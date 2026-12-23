export default function PageHead({kicker,title,children}:{kicker:string;title:string;children?:React.ReactNode}){
 return <header className="head"><p className="kicker">{kicker}</p><h1>{title}</h1>{children&&<div className="lead">{children}</div>}</header>}
