import { useSelector } from "react-redux";
import type { RootState } from "../store";
import PostItem from "./PostItem";

export default function PostList() {
    const posts = useSelector(
        (state: RootState) => state.posts.items
    )

    if (posts.length === 0) {
        return <p>No posts yet.</p>
    }

    return (
        <ul className="post-list"> {
            posts.map((post) => (
                <li key={post.id}>
                    <PostItem post={post} />
                </li>
            ))
        } </ul>
    )
}