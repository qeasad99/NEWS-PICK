
import News from "./com/News";
import Board from "./com/Board";
import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'

function App() {

    return (
        <>


            <News />
            <Board />

            <footer>
                <div className="footer-inner">
                    <h2>NEWS <span>PICK.</span></h2>
                    <p>오늘 주목해야 할 뉴스, NEWS PICK</p>

                    <div className="footer-info">
                        <p>NEWS PICK은 다양한 뉴스 정보를 전달합니다.</p>
                        <p>기사 및 이미지의 저작권은 각 언론사에 있습니다.</p>
                    </div>

                    <small>© 2026 NEWS PICK. All rights reserved.</small>
                </div>
            </footer>

        </>
    )
}

export default App
