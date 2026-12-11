import { useEffect, useRef, useState } from "react";
import { usePage } from "@inertiajs/react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { User, Send, Loader2, MessageSquare } from "lucide-react";

dayjs.extend(relativeTime);

const colors = {
    primary: "rgb(var(--color-primary))",
    secondary: "rgb(var(--color-secondary))",
};

export default function CommentBox({ postId }) {
    const { props } = usePage();
    const user = props.auth?.user;
    const textareaRef = useRef(null);

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isDark, setIsDark] = useState(typeof document !== "undefined" && document.documentElement.classList.contains("dark"));

    useEffect(() => {
        fetchComments();
    }, [postId]);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsDark(document.documentElement.classList.contains("dark"));
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!textareaRef.current) return;
        textareaRef.current.style.height = "auto";
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }, [comment]);

    const theme = {
        bg: isDark ? "rgb(var(--color-heading))" : "rgb(var(--color-background))",
        softBg: isDark ? "rgb(var(--color-primary))" : "rgb(var(--color-secondary) / 0.15)",
        text: isDark ? "rgb(var(--color-background))" : "rgb(var(--color-heading))",
        muted: isDark ? "rgb(var(--color-background) / 0.8)" : "rgb(var(--color-text))",
        border: "rgb(var(--color-accent) / 0.25)",
        borderHover: "rgb(var(--color-accent) / 0.65)",
        placeholder: isDark ? "rgb(var(--color-background) / 0.65)" : "rgb(var(--color-text) / 0.6)",
    };

    const fetchComments = async () => {
        try {
            const response = await fetch(`/comments/${postId}`, {
                headers: { Accept: "application/json" },
            });

            if (!response.ok) throw new Error("Failed to fetch comments");

            const data = await response.json();
            setComments(data.comments || []);
        } catch (err) {
            console.error(err);
        }
    };

    const submitComment = async (e) => {
        e.preventDefault();

        if (!comment.trim()) {
            setError("Comment cannot be empty");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute("content");

            if (!csrfToken) throw new Error("CSRF token not found");

            const response = await fetch("/comment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "X-CSRF-TOKEN": csrfToken,
                },
                body: JSON.stringify({
                    post_id: postId,
                    comment: comment.trim(),
                }),
            });

            if (!response.ok) throw new Error("Failed to post comment");

            const data = await response.json();

            if (data.status === "success") {
                setComment("");
                await fetchComments();
            } else {
                setError("Failed to post comment");
            }
        } catch (err) {
            console.error(err);
            setError("Failed to post comment");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-5 border-primary/15 bg-background/50 p-4 sm:p-6 dark:bg-primary/20 relative isolate flex w-full flex-col items-center overflow-hidden rounded-[28px] border">
            <svg aria-hidden="true" viewBox="0 0 260 160" className="bottom-0 right-0 h-32 w-52 pointer-events-none absolute -z-10" preserveAspectRatio="none">
                <path className="fill-secondary" d="M0 160C90 150 115 70 185 62S245 18 260 0V160Z" />
                <path className="fill-primary" d="M70 160C135 132 200 135 260 45V160Z" />
                <path className="stroke-background/80" fill="none" strokeWidth="2" d="M0 160C90 150 115 70 185 62S245 18 260 0" />
            </svg>
            {user ? (
                <form onSubmit={submitComment} className="max-w-2xl w-full">
                    <div className="gap-2.5 flex items-start">
                        <div className="h-8 w-8 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-primary flex shrink-0 items-center justify-center border">
                            <User className="h-4 w-4 text-background" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <textarea
                                ref={textareaRef}
                                rows={2}
                                value={comment}
                                disabled={loading}
                                onChange={(e) => {
                                    setComment(e.target.value);
                                    if (error) setError("");
                                }}
                                placeholder="Write your comment..."
                                className="rounded-2xl px-3 py-2 text-sm w-full resize-none overflow-hidden border transition outline-none focus:ring-2"
                                style={{
                                    color: theme.text,
                                    backgroundColor: theme.bg,
                                    borderColor: theme.border,
                                    "--tw-ring-color": "rgb(var(--color-primary) / 0.2)",
                                }}
                            />

                            {error && (
                                <p role="alert" className="mt-1 text-xs font-semibold" style={{ color: theme.text }}>
                                    {error}
                                </p>
                            )}

                            <div className="mt-1.5 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading || !comment.trim()}
                                    className="rounded-2xl px-3 py-1.5 text-sm font-normal text-background dark:text-heading inline-flex items-center transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                    style={{
                                        backgroundColor: isDark ? colors.secondary : colors.primary,
                                    }}>
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                                            Posting...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-1.5 h-4 w-4" />
                                            Post Comment
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            ) : (
                <div
                    className="max-w-2xl rounded-2xl p-4 w-full border text-center"
                    style={{
                        borderColor: theme.border,
                        backgroundColor: theme.softBg,
                    }}>
                    <p className="text-sm" style={{ color: theme.text }}>
                        Please login to comment
                    </p>

                    <a href="/login" className="mt-1 text-sm inline-block hover:opacity-80" style={{ color: isDark ? colors.secondary : colors.primary }}>
                        Login
                    </a>
                </div>
            )}

            <div className="mt-4 max-w-2xl w-full">
                <div className="mb-2.5 flex items-center justify-between">
                    <h4 className="text-sm font-semibold" style={{ color: theme.text }}>
                        Comments ({comments.length})
                    </h4>
                </div>

                {comments.length ? (
                    <div className="space-y-2.5 pr-1 max-h-[40vh] overflow-y-auto">
                        {comments.map((c) => (
                            <div
                                key={c.id}
                                className="gap-2.5 rounded-2xl p-3 hover:shadow-sm flex border transition"
                                style={{
                                    borderColor: theme.border,
                                    backgroundColor: theme.bg,
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.borderColor = theme.borderHover)}
                                onMouseLeave={(e) => (e.currentTarget.style.borderColor = theme.border)}>
                                <div
                                    className="h-8 w-8 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md text-sm font-semibold flex shrink-0 items-center justify-center border"
                                    style={{
                                        borderColor: theme.border,
                                        backgroundColor: theme.softBg,
                                        color: isDark ? colors.secondary : colors.primary,
                                    }}>
                                    {(c.user_name || "U").charAt(0).toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="gap-1 flex flex-wrap items-center justify-between">
                                        <span className="text-sm font-semibold" style={{ color: theme.text }}>
                                            {c.user_name}
                                        </span>

                                        <span className="text-[11px]" style={{ color: theme.muted }}>
                                            {dayjs(c.created_at).fromNow()}
                                        </span>
                                    </div>

                                    <p className="mt-0.5 text-sm leading-5 break-words" style={{ color: theme.muted }}>
                                        {c.comment}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl py-6 bg-background border border-dashed text-center">
                        <div
                            className="mb-2 h-9 w-9 mx-auto flex items-center justify-center rounded-full"
                            style={{
                                backgroundColor: isDark ? colors.secondary : colors.primary,
                            }}>
                            <MessageSquare className="h-4 w-4 text-background dark:text-heading" />
                        </div>

                        <h4 className="text-sm font-semibold" style={{ color: theme.text }}>
                            No comments yet
                        </h4>

                        <p className="mt-0.5 text-xs" style={{ color: theme.muted }}>
                            Be the first to share your thoughts!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
