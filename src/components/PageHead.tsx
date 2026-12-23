import Sun from './Sun'
export default function PageHead({title,children}:{kicker?:string;title:string;children?:React.ReactNode}){
 return <header className="head"><Sun id="ph" className="sun mini"/><h1 data-r>{title}</h1>{children&&<div className="lead" data-r>{children}</div>}</header>}
