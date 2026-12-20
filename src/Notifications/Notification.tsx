import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getNotify, getNotifyCount, markAllRead, markNotifyRead } from "./apis/Notify.api"
import { timeAgo } from "../utils/timeago"
import "./Notification.css"

type IconName = "like" | "comment" | "follow" | "share" | "check" | "checks" | "default"

function NoticeIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    like: <path d="M20.8 8.6c0 4.2-8.8 10-8.8 10S3.2 12.8 3.2 8.6a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z" />,
    comment: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.5-.7L3 21l1.7-5a8.5 8.5 0 1 1 16.3-4.5Z" />,
    follow: <><circle cx="9" cy="7" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M19 8v6m-3-3h6" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.5 10.5 7-4m-7 7 7 4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    checks: <><path d="m2 12 4 4L16 6M11 16l10-10" /></>,
    default: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM9 21h6" /></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function getNoticeKind(type: string): Exclude<IconName, "check" | "checks"> {
  const value = type.toLowerCase()
  if (value.includes("follow")) return "follow"
  if (value.includes("like")) return "like"
  if (value.includes("comment") || value.includes("repl")) return "comment"
  if (value.includes("share")) return "share"
  return "default"
}

const descriptions = {
  follow: "followed you",
  like: "liked your post",
  comment: "commented on your post",
  share: "shared your post",
  default: "sent you a notification",
}

export default function Notification() {
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const queryClient = useQueryClient()
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["notify", filter],
    queryFn: () => getNotify(filter === "unread"),
  })
  const { data: count } = useQuery({ queryKey: ["notifyCount"], queryFn: getNotifyCount })
  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ["notify"] })
    void queryClient.invalidateQueries({ queryKey: ["notifyCount"] })
  }
  const single = useMutation({ mutationFn: markNotifyRead, onSuccess: refresh })
  const all = useMutation({ mutationFn: markAllRead, onSuccess: refresh })
  const unreadCount = count?.data.unreadCount ?? 0
  const notices = data?.data.notifications ?? []

  return (
    <section className="notifications-panel" aria-labelledby="notifications-title">
      <div className="notifications-heading">
        <div className="notifications-heading-row">
          <div>
            <h1 id="notifications-title">Notifications</h1>
            <p>Realtime updates for likes, comments, shares, and follows.</p>
          </div>
          <button className="mark-all-button" type="button" onClick={() => all.mutate()} disabled={all.isPending || unreadCount === 0}>
            <NoticeIcon name="checks" /> Mark all as read
          </button>
        </div>
        <div className="notification-filters" aria-label="Filter notifications">
          <button type="button" className={filter === "all" ? "selected" : ""} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
          <button type="button" className={filter === "unread" ? "selected" : ""} aria-pressed={filter === "unread"} onClick={() => setFilter("unread")}>
            Unread <span>{unreadCount}</span>
          </button>
        </div>
      </div>
      <div className="notification-list" aria-live="polite">
        {isLoading ? <p className="notification-message">Loading notifications…</p> :
          isError ? <div className="notification-message">Could not load notifications. <button type="button" onClick={() => void refetch()}>Try again</button></div> :
          notices.length === 0 ? <p className="notification-message">{filter === "unread" ? "No unread notifications." : "No notifications yet."}</p> :
          notices.map(notice => {
            const kind = getNoticeKind(notice.type)
            const name = notice.actor?.name || "Someone"
            return (
              <article key={notice._id} className={`notification-card${notice.isRead ? "" : " is-unread"}`}>
                <div className="notification-avatar-wrap">
                  {notice.actor?.photo ? <img className="notification-avatar" src={notice.actor.photo} alt="" /> :
                    <span className="notification-avatar notification-initial">{name.charAt(0).toUpperCase()}</span>}
                  <span className={`notification-type type-${kind}`}><NoticeIcon name={kind} /></span>
                </div>
                <div className="notification-content">
                  <p><strong>{name}</strong> {descriptions[kind]}</p>
                  {!notice.isRead && kind === "follow" && <p className="notification-detail">{name}</p>}
                  {notice.isRead ? <span className="notification-read"><NoticeIcon name="check" /> Read</span> :
                    <button className="mark-read-button" type="button" disabled={single.isPending || all.isPending} onClick={() => single.mutate(notice._id)}>
                      <NoticeIcon name="check" /> Mark as read
                    </button>}
                </div>
                <div className="notification-time">
                  <time dateTime={notice.createdAt}>{timeAgo(notice.createdAt).replace(/ ago$/, "")}</time>
                  {!notice.isRead && <span className="notification-dot" aria-label="Unread" />}
                </div>
              </article>
            )
          })}
        {(single.isError || all.isError) && <p className="notification-message" role="alert">Could not mark notifications as read. Please try again.</p>}
      </div>
    </section>
  )
}

