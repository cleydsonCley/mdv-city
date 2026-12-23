export type Field={k:string;l:string;t?:'area'|'number'|'bool'|'status'|'image'|'category';req?:boolean}
const img=(k='image_url'):Field=>({k,l:'Imagem (JPG, PNG ou WebP, até 2 MB)',t:'image'})
const name={k:'name',l:'Nome',req:true},desc={k:'description',l:'Descrição',t:'area' as const},sort={k:'sort',l:'Ordem',t:'number' as const}
export const T:Record<string,{label:string;title:string;f:Field[]}>={
 news_categories:{label:'Categorias',title:'name',f:[name]},
 news:{label:'Notícias',title:'title',f:[{k:'title',l:'Título',req:true},{k:'slug',l:'Endereço (ex.: minha-noticia)',req:true},desc,{k:'category_id',l:'Categoria',t:'category'},{k:'body',l:'Texto',t:'area'},{k:'published',l:'Publicada',t:'bool'},img('cover_url')]},
 districts:{label:'Bairros',title:'name',f:[name,desc,sort,img()]},
 game_systems:{label:'Sistemas',title:'name',f:[name,desc,{k:'status',l:'Status',t:'status'},sort,img()]},
 vehicles:{label:'Veículos',title:'name',f:[name,{k:'category',l:'Categoria'},desc,img()]},
 team_members:{label:'Equipe',title:'name',f:[name,{k:'role',l:'Função'},{k:'bio',l:'Biografia',t:'area'},img('photo_url'),{k:'social_url',l:'Rede social (https://…)'}]},
 faq:{label:'FAQ',title:'question',f:[{k:'question',l:'Pergunta',req:true},{k:'answer',l:'Resposta',t:'area',req:true},sort]}
}
