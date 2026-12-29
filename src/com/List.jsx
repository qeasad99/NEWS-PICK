import { useEffect, useState } from "react";
import { db } from "../firebase"
import { collection, onSnapshot, orderBy, query, doc, deleteDoc } from "firebase/firestore";

function List() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        const q = query(collection(db, "posts"), orderBy("createdAt", "desc"))
        onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),


            }))
            setPosts(data);
        })


    }, []);


    return (
        <>
            <h2>댓글 목록</h2>
            <div className="txtlist">
                {/* 예시 댓글 */}
                <div className="comment-item">
                    <h3>abcdef123</h3>
                    <h3 className="comment-content">
                        좋은 뉴스 감사합니다!
                    </h3>
                    <h3>2026. 12. 29. 오후 2:38:04</h3>
                </div>

                {
                    posts.map((post) => {
                        console.log(post);
                        return (

                            <>    <div className="comment-item">
                                <h3>{post.userId}</h3>
                                <h3 className="comment-content">{post.content}</h3>
                                <h3>{post.createdAt?.toDate().toLocaleString("ko-KR")}</h3>  </div>
                            </>
                        )




                    })

                }</div>
        </>


    )
}
export default List;