import Link from 'next/link'
// import Layout from '@/src/app/layout'
import utilStyles from '@/src/app/styles/utils.module.css'
import Alert from '@/src/app/components/alert'
export const metadata = {
    title: 'First Post',
    description: '这是我的第一篇帖子',
}
import Head from 'next/head'
import { getSortedPostsData } from '@/lib/posts'
// export async function getStaticProps() {
//     const allPostsData = getSortedPostsData()
//     return {
//         props: {
//             allPostsData
//         }
//     }
// }
export default function FirstPost() {
    const allPostsData = getSortedPostsData();
    return (
        // <Layout>《》
        <>
            {/* <Head><title>1111</title></Head> 旧版本已不适用*/}
            < h1 > First Post</h1 >
            <Alert type="success">
                <strong>成功：</strong> 你的配置文件已更新！
            </Alert>

            <Alert type="error">
                <strong>错误：</strong> 无法连接到服务器，请重试。
            </Alert>
            <h2>
                <Link href='/'>
                    Back to home1
                </Link>
            </h2>
            <Head>…</Head>
            <section className={utilStyles.headingMd}>…</section>
            <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
                <h2 className={utilStyles.headingLg}>Blog</h2>
                <ul className={utilStyles.list}>
                    {allPostsData.map(({ id, date, title }) => (
                        <li className={utilStyles.listItem} key={id}>
                            {title}
                            <br />
                            {id}
                            <br />
                            {date}
                        </li>
                    ))}
                </ul>
            </section>
        </>
        // </Layout>
    )
}