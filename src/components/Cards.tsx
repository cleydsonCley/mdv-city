export default function Cards({items,empty}:{items:{id:string;title:string;sub?:string;text?:string;img?:string;link?:string}[];empty:string}){
 if(!items.length)return <p className="empty">{empty}</p>
 return <ul className="grid">{items.map(x=><li key={x.id} className="card">{x.img&&<img src={x.img} alt={x.title} loading="lazy"/>}{x.sub&&<small className="kicker">{x.sub}</small>}<h2 className="h3">{x.title}</h2>{x.text&&<p>{x.text}</p>}{x.link&&<a href={x.link} target="_blank" rel="noopener noreferrer" className="more">Rede social</a>}</li>)}</ul>}
