
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import List from "./List";

function Board() {
    const [userId, setUserId] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        await addDoc(collection(db, "posts"), {
            userId,
            content,
            createdAt: serverTimestamp(),
        });

        setUserId("");
        setContent("");
    };

    return (
        <div className="bgcolor">
            <h2>NEWS 댓글</h2>

            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>아이디</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="아이디를 입력해주세요"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>내용</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="댓글을 입력해주세요"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    댓글 등록
                </Button>
            </Form>

            <div className="comment-list">
                <List />
            </div>
        </div>
    );
}

export default Board;
