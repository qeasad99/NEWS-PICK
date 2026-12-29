
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [
            react(),
            {
                name: 'local-news-api',

                configureServer(server) {
                    server.middlewares.use('/api/news', async (req, res) => {
                        try {
                            const API_KEY = env.VITE_APIKEY;

                            if (!API_KEY) {
                                throw new Error('API KEY를 찾을 수 없습니다.');
                            }

                            const params = new URL(
                                req.url,
                                'http://localhost'
                            );

                            const category = params.searchParams.get('category') || 'general';

                            const url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`;

                            const response = await fetch(url);
                            const data = await response.json();

                            res.setHeader('Content-Type', 'application/json');
                            res.statusCode = response.status;
                            res.end(JSON.stringify(data));

                        } catch (error) {
                            console.log('뉴스 API 오류:', error);

                            res.statusCode = 500;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({
                                message: error.message
                            }));
                        }
                    });
                }
            }
        ],
    };
});
