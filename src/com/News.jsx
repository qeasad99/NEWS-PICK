import { useEffect, useState } from "react";

function News() {
    const API_KEY = import.meta.env.VITE_APIKEY;
    // console.log(API_KEY)
    const [newsList, setNewsList] = useState([]);
    const news = async (category) => {
        try {
            const url = `/api/news?category=${category}`;

            const res = await fetch(url);
            const data = await res.json();

            if (res.ok && data.articles) {
                setNewsList(data.articles);
            } else {
                console.log("뉴스 불러오기 실패:", data);
                setNewsList([]);
            }
        } catch (error) {
            console.log("오류 발생:", error);
            setNewsList([]);
        }
    };

    useEffect(() => {
        news("general");

    }, []);

    return (
        <><div className="title">
            <div className="titletxt">
                <h2>NEWS PICK</h2>
                <h3>세상의 모든 소식, 한눈에 만나다</h3>
                <p>경제 · 기술 · 연예 · 스포츠 등 다양한 분야의 주요 뉴스를 한곳에서 만나보세요</p></div></div>



            <div className="buttonall">

                <button onClick={() => news("general")}>전체</button>
                <button onClick={() => news("world")}>세계</button>
                <button onClick={() => news("nation")}>국내</button>
                <button onClick={() => news("business")}>경제</button>
                <button onClick={() => news("technology")}>기술</button>
                <button onClick={() => news("entertainment")}> 연예</button>
                <button onClick={() => news("sports")}>스포츠</button>
                <button onClick={() => news("science")}>과학</button>
                <button onClick={() => news("health")}>건강</button>

            </div>



            <div>
                <div className="list">
                    {
                        newsList.map((item, index) => (

                            <div key={index} className="card">
                                <h3>{item.title}</h3>
                                <img src={item.image} alt="" />
                                <p>{item.description}</p>
                                <p className="source">출처 | {item.source.name}</p>
                                <a href={item.url} target="_blank">기사보기</a>
                            </div>

                        ))
                    }
                </div></div>


        </>

    );
}
export default News;