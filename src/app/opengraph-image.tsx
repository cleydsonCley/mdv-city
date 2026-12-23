import {ImageResponse} from 'next/og'
export const size={width:1200,height:630},contentType='image/png',alt='MDV CITY'
export default function OG(){return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:80,color:'#fff',background:'linear-gradient(#0b0f2e 40%,#5b1a7a,#ff7a45)'}}><div style={{fontSize:130,color:'#ff2e88'}}>MDV CITY</div><div style={{fontSize:48}}>Uma cidade, infinitas histórias.</div></div>,size)}
