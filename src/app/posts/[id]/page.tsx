
// import { getPostData } from '@/lib/posts'; // 假设你的工具函数在这里
// import Date from '@/src/app/components/date';
// import utilStyles from '@/src/app/styles/utils.module.css'
// import Link from 'next/link';
// /**
//  * 2. 代替旧版的 next/head
//  * 动态设置页面标题和元数据
//  */
// export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
//     // 报错信息中的 Symbol(async_id_symbol) 清楚地显示 params 现在是一个挂起的异步对象。

//     // 过去：params 是一个普通对象，你可以直接 params.id。

//     // 现在：params 是一个 Promise，你必须先“拆箱”（Unwrap）它。
//     // ✅ 1. 先进行异步解构（Unwrap）
//     const resolvedParams = await params;

//     // ✅ 2. 现在可以安全地打印和访问属性了
//     console.log('解构后的 id:', resolvedParams.id);

//     const { id } = resolvedParams;
//     const postData = await getPostData(id);//getpostdata根据id

//     return {
//         title: `${postData.title} - 我的博客`,
//         description: `正在阅读关于 ${postData.title} 的文章`,
//     };
// }
// export default async function Page({
//     params
// }: {
//     params: Promise<{ id: string }>
// }) {
//     // 1. 获取 ID（Next.js 15+ 中 params 是 Promise）
//     const { id } = await params;

//     // 2. 直接调用你的数据获取函数
//     const postData = await getPostData(id);
//     console.log('Post Data Content:', postData.contentHtml);
//     // 3. 直接渲染
//     return (
//         <article>
//             <h1 className={utilStyles.headingXl}>{postData.title}</h1>
//             <div className={utilStyles.lightText}>
//                 <Date dateString={postData.date} />
//             </div>
//             {/* <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} /> */}
//             <Link href={'/'}>
//                 Back to home1
//             </Link>
//         </article>

//     );
// }
export default function Test() { return 123 }