import Link from "next/link" //引入Link组件
export default function Home() {
  return (
    <div>
      Home
       <div>
            <Link href="/about">跳转About页面</Link>
            <br />
            <Link href={{pathname: "/about", query: {name: "张三"}}}>跳转About并且传入参数</Link>
            <br />
            <Link href="/page" prefetch={true}>预获取page页面</Link>
            <br />
            <Link href="/xm" scroll={true}>保持滚动位置</Link>
            <br />
            <Link href="/daman" replace={true}>替换当前页面</Link>
        </div>
    </div>
  );
}
