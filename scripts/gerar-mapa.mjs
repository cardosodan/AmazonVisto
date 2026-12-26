// Desenha images/mapa-brasil.svg: os estados do Brasil, com o Amazonas em destaque.
// Dados: Natural Earth 1:50m (domínio público), em GeoJSON. Rodar na raiz do projeto:
//   npm i --no-save d3-geo topojson-server topojson-client topojson-simplify
//   node scripts/gerar-mapa.mjs PASTA_COM_OS_GEOJSON
// No fim, mostra onde cada cidade cai no desenho (os pontos das rotas, no index.html).
import {readFileSync,writeFileSync} from 'node:fs';
import {geoMercator,geoPath} from 'd3-geo';import {topology} from 'topojson-server';import {feature,mesh} from 'topojson-client';import {presimplify,simplify} from 'topojson-simplify';
const G=process.argv[2];const st=JSON.parse(readFileSync(G+'/ne_50m_admin_1_states_provinces.json'));
const br={type:'FeatureCollection',features:st.features.filter(f=>f.properties.adm0_a3==='BRA')};
const W=800,H=800;const pr=geoMercator().fitExtent([[20,24],[780,776]],br).clipExtent([[-10,-10],[W+10,H+10]]);
let t=presimplify(topology({br}));t=simplify(t,0.018);const p=geoPath(pr).digits(1);
const am=feature(t,t.objects.br).features.find(f=>f.properties.name==='Amazonas');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <path fill="#c3c8d6" d="${p(feature(t,t.objects.br))}"/>
  <path fill="none" stroke="#f3f4f1" stroke-width="1.6" stroke-linejoin="round" d="${p(mesh(t,t.objects.br,(a,b)=>a!==b))}"/>
  <path fill="#0f1862" d="${p(am)}"/>
</svg>
`;writeFileSync('images/mapa-brasil.svg',svg);console.log(svg.length,br.features.length);
for(const [n,c] of Object.entries({MAO:[-60.022,-3.13],BSB:[-47.88,-15.80],SAO:[-46.70,-23.62],RIO:[-43.17,-22.91],REC:[-34.89,-8.06],POA:[-51.17,-30.01]}))console.log(n,pr(c).map(v=>v.toFixed(1)));
