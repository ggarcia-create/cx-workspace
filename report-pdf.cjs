const pdfLib=require('pdf-lib');
const {PDFDocument,StandardFonts,rgb}=pdfLib;
const palette=['#488b78','#6489c6','#dca958','#a17dbb','#cf7f87','#8b9cab'];
const color=hex=>rgb(...hex.replace('#','').match(/../g).map(s=>parseInt(s,16)/255));
const clean=value=>String(value??'').normalize('NFC').replace(/[\u2010-\u2015]/g,'-').replace(/\u2026/g,'...').replace(/[^\x20-\x7e\xa0-\xff\n]/g,'');
const money=n=>'$ '+(n/100).toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
const pct=(n,d)=>d?(100*n/d).toLocaleString('es-MX',{maximumFractionDigits:1})+' %':'0 %';
const pp=n=>n===null||n===undefined?'—':n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})+' pp';
async function createReportPDF(analyses){
 const doc=await PDFDocument.create();doc.setTitle('Reporte de devoluciones - Rematech');doc.setAuthor('Rematech - CX Workspace');
 const regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold),W=595.28,H=841.89,margin=30,inner=W-margin*2;
 function text(page,value,x,top,size=9,options={}){page.drawText(clean(value),{x,y:H-top-size,font:options.bold?bold:regular,size,color:color(options.color||'#344b55')});}
 function wrap(value,width,size=8.5,isBold=false){const font=isBold?bold:regular,lines=[];for(const paragraph of clean(value).split('\n')){let line='';for(const word of paragraph.split(/\s+/)){if(font.widthOfTextAtSize((line?line+' ':'')+word,size)>width&&line){lines.push(line);line='';}line+=(line?' ':'')+word;}lines.push(line);}return lines;}
 function paragraph(page,value,x,top,width,size=8.5,lineHeight=11,options={}){let y=top;for(const line of wrap(value,width,size,options.bold)){text(page,line,x,y,size,options);y+=lineHeight;}return y;}
 function box(page,x,top,width,height,fill='#ffffff',stroke='#e0e7e5',radius=6){page.drawRectangle({x,y:H-top-height,width,height,color:color(fill),borderColor:color(stroke),borderWidth:.7,borderRadius:radius});}
 function heading(page,title,x,top,width){text(page,title,x,top,10,{bold:true,color:'#284b60'});page.drawLine({start:{x,y:H-top-15},end:{x:x+width,y:H-top-15},color:color('#dca958'),thickness:1.5});}
 function header(page,a,subtitle=''){box(page,margin,22,inner,62,'#183b5b','#183b5b');text(page,'REMATECH  |  CUSTOMER EXPERIENCE',margin+13,30,7.5,{color:'#dbe7ed'});text(page,subtitle||'Reporte de devoluciones',margin+13,42,17,{bold:true,color:'#ffffff'});const scope=a.filter.mode==='area'?(a.filter.area||'Todas las áreas'):'General';text(page,`${scope}  ·  ${a.filter.from} al ${a.filter.to}`,margin+13,68,8.5,{color:'#ffffff'});}
 function foot(page,index,note='CX Workspace · MXN'){page.drawLine({start:{x:margin,y:34},end:{x:W-margin,y:34},color:color('#dfe7ee'),thickness:.5});text(page,note,margin,H-27,7.2,{color:'#72817f'});text(page,String(index),W-margin-12,H-27,7.2,{color:'#72817f'});}
 function ranking(page,items,total,x,top,width,height=140,{value='count',format=null,denominator=total,maxItems=5}={}){
  if(!items.length){paragraph(page,'Sin datos para este periodo.',x,top,width,8);return;}
  const chosen=items.slice(0,maxItems),max=Math.max(1,...chosen.map(i=>Number(i[value]||0))),rowHeight=height/chosen.length;
  chosen.forEach((item,n)=>{const t=top+n*rowHeight,label=clean(item.label),lines=wrap(label,width-65,7.4).slice(0,2);lines.forEach((line,k)=>text(page,line,x,t+k*8,7.4));const barY=t+lines.length*8+2,barW=width-67,amount=Number(item[value]||0);box(page,x,barY,barW,4,'#edf2f1','#edf2f1',1);box(page,x,barY,barW*amount/max,4,palette[n%palette.length],palette[n%palette.length],1);const shown=format?format(amount):String(item.count||0),share=value==='count'?item.count:amount;text(page,`${shown} · ${pct(share,denominator)}`,x+barW+5,t+2,7,{bold:true,color:'#536861'});});
 }
 function trend(page,points,x,top,width,height){
  if(!points.length){paragraph(page,'Sin meses para mostrar.',x,top,width);return;}
  const left=x+27,right=x+width-8,yTop=top+12,yBottom=top+height-27,max=Math.max(.1,...points.flatMap(p=>[p.claims||0,p.executed||0]));
  [0,.5,1].forEach(frac=>{const yy=yBottom-frac*(yBottom-yTop);page.drawLine({start:{x:left,y:H-yy},end:{x:right,y:H-yy},color:color('#e4ebe9'),thickness:.6});text(page,`${(max*frac).toFixed(1)}%`,x,yy-4,6.5,{color:'#73817f'});});
  const px=i=>points.length===1?(left+right)/2:left+i*(right-left)/(points.length-1),py=v=>yBottom-(v||0)/max*(yBottom-yTop);
  [['claims','#6489c6'],['executed','#dca958']].forEach(([key,tone])=>{let prev=null;points.forEach((p,i)=>{if(p[key]===null)return;const current={x:px(i),y:py(p[key])};if(prev)page.drawLine({start:{x:prev.x,y:H-prev.y},end:{x:current.x,y:H-current.y},color:color(tone),thickness:2});page.drawCircle({x:current.x,y:H-current.y,size:2.5,color:color(tone),borderColor:color('#ffffff'),borderWidth:.6});prev=current;});});
  const step=Math.max(1,Math.ceil(points.length/9));points.forEach((p,i)=>{if(i%step===0||i===points.length-1)text(page,p.month.slice(5,7)+'/'+p.month.slice(2,4),px(i)-9,yBottom+6,6.5,{color:'#73817f'});});
  page.drawLine({start:{x:x+8,y:H-(top+height-2)},end:{x:x+19,y:H-(top+height-2)},color:color('#6489c6'),thickness:2});text(page,'% reclamos',x+22,top+height-7,7,{color:'#5b6d76'});page.drawLine({start:{x:x+104,y:H-(top+height-2)},end:{x:x+115,y:H-(top+height-2)},color:color('#dca958'),thickness:2});text(page,'% ejecutados',x+118,top+height-7,7,{color:'#5b6d76'});
 }
 let number=0;
 for(const a of analyses){
  const n=a.rows.length;let page=doc.addPage([W,H]);header(page,a,'Resumen ejecutivo');
  const gap=7,kw=(inner-gap*3)/4,kpis=[['Ventas',a.salesAvailable?money(a.sales):'Sin base','Base completa','#488b78'],['Reclamos',money(a.total),a.claimRate===null?'Tasa sin base':pct(a.claimRate)+' de ventas','#6489c6'],['Ejecutados',money(a.executedTotal),a.executedRate===null?'Tasa sin base':pct(a.executedRate)+' de ventas','#dca958'],['Mitigado',pp(a.mitigatedRate),'Diferencia entre tasas','#a17dbb']];
  kpis.forEach(([label,value,sub,tone],i)=>{const x=margin+i*(kw+gap);box(page,x,94,kw,57,'#ffffff','#e0e7e5');box(page,x,94,kw,3,tone,tone,0);text(page,label,x+8,101,7.5,{color:'#687a81'});const size=Math.min(14,(kw-14)/Math.max(1,bold.widthOfTextAtSize(clean(value),1)));text(page,value,x+8,114,size,{bold:true,color:'#26383f'});text(page,sub,x+8,137,6.3,{color:'#72817f'});});
  box(page,margin,159,inner,26,'#f1f6f4','#f1f6f4');text(page,`${n} expedientes`,margin+9,167,8.5,{bold:true,color:'#315f50'});text(page,`${a.typeCounts[0]} devoluciones  ·  ${a.typeCounts[1]} cambios  ·  ${a.typeCounts[2]} servicios  ·  ${a.typeCounts[3]} reembolsos parciales`,margin+108,168,7.2,{color:'#60746e'});
  box(page,margin,194,inner,245);heading(page,'Evolución mensual',margin+10,204,inner-20);text(page,'Tasas por fecha de ingreso; ventas mensuales completas.',margin+10,224,7.3,{color:'#73817f'});trend(page,a.trend,margin+10,235,inner-20,184);
  const gap2=10,pw=(inner-gap2)/2;box(page,margin,449,pw,211);box(page,margin+pw+gap2,449,pw,211);heading(page,'Motivos de reclamo',margin+10,459,pw-20);text(page,'Expedientes únicos · distribución por motivo',margin+10,479,7,{color:'#73817f'});ranking(page,a.reasons,n,margin+10,495,pw-20,135,{maxItems:5});heading(page,'Reclamos por canal',margin+pw+gap2+10,459,pw-20);text(page,'Importe reclamado · participación sobre el total',margin+pw+gap2+10,479,7,{color:'#73817f'});ranking(page,a.channels,a.total,margin+pw+gap2+10,495,pw-20,135,{value:'total',format:money,denominator:a.total,maxItems:5});
  box(page,margin,672,inner,77,'#f3f6fa','#f3f6fa');text(page,'LECTURA RÁPIDA',margin+11,682,7,{bold:true,color:'#29495f'});const topReason=a.reasons[0],topModel=a.products[0];paragraph(page,[topReason?`${topReason.label}: ${topReason.count} expedientes (${pct(topReason.count,n)}).`:'Sin reclamos en el periodo.',a.mitigatedRate===null?'Mitigación: sin base de ventas.':`Mitigación: ${pp(a.mitigatedRate)}.`,topModel?`Modelo con más reclamos: ${topModel.label} (${topModel.count}).`:null].filter(Boolean).join('   ·   '),margin+11,698,inner-22,8,13);
  foot(page,++number,'CX Workspace · Reclamos fechados por ingreso · MXN');

  page=doc.addPage([W,H]);header(page,a,'Concentración de reclamos');text(page,'Los gráficos muestran dónde se agrupan los expedientes.',margin,97,8,{color:'#73817f'});
  const gap3=10,cw=(inner-gap3)/2,ch=275;const cards=[{title:'Área responsable',items:a.areas,total:n,sub:'Expedientes por área'},{title:'Equipos con más devoluciones',items:a.returnsByModel,total:a.rows.filter(r=>r.type===0||r.type===1).length,sub:'Cambios y devoluciones agrupados por modelo'},{title:'Equipos con más fallas',items:a.faultsByModel,total:a.functionalFaultCount,sub:'Problemas funcionales agrupados por modelo'},{title:'Lotes con más fallas',items:a.lotsByFault,total:a.lotIdentifiedCount,sub:`${a.missingLots} expedientes sin lote identificable`}];
  cards.forEach((c,i)=>{const col=i%2,row=Math.floor(i/2),x=margin+col*(cw+gap3),t=116+row*(ch+12);box(page,x,t,cw,ch);heading(page,c.title,x+12,t+12,cw-24);paragraph(page,c.sub,x+12,t+34,cw-24,7.5,10);ranking(page,c.items,c.total,x+12,t+57,cw-24,175,{maxItems:5});});
  box(page,margin,695,inner,54,'#fbf6ea','#f0e3c7');text(page,'Nota de lectura',margin+11,705,7.5,{bold:true,color:'#806320'});paragraph(page,'El lote se obtiene del barcode. Se muestra el número de fallas, no una tasa: aún no se cuenta con las unidades vendidas por lote.',margin+11,719,inner-22,7.5,10);
  foot(page,++number,'Conteos de expediente · No implica tasa de falla por lote');

  page=doc.addPage([W,H]);header(page,a,'Motivos y fallas reportadas');paragraph(page,'Desglose breve por motivo principal. Las menciones adicionales no duplican expedientes en los totales.',margin,96,inner,7.6,10);
  const sections=a.sections||[],sectionGap=10,available=H-171-65,sectionH=Math.min(205,(available-sectionGap*Math.max(0,sections.length-1))/Math.max(1,sections.length));
  sections.forEach((section,i)=>{const top=123+i*(sectionH+sectionGap);box(page,margin,top,inner,sectionH);text(page,section.label,margin+12,top+10,9.5,{bold:true,color:'#284b60'});text(page,`${section.count} exp.`,W-margin-53,top+11,7.5,{bold:true,color:'#526b67'});page.drawLine({start:{x:margin+12,y:H-top-27},end:{x:W-margin-12,y:H-top-27},color:color('#e5ebea'),thickness:.6});const colW=(inner-34)/2,left=margin+12,right=margin+22+colW,graphTop=top+37,graphHeight=Math.max(65,sectionH-70);
   if(i===0){text(page,'Problema / componente',left,top+33,7.5,{bold:true});ranking(page,section.items,section.count,left,graphTop+10,colW,graphHeight,{maxItems:4});text(page,'Falla específica',right,top+33,7.5,{bold:true});ranking(page,section.specifics,section.count,right,graphTop+10,colW,graphHeight,{maxItems:4});}else{text(page,'Motivos específicos',left,top+33,7.5,{bold:true});ranking(page,section.items,section.count,left,graphTop+10,colW,graphHeight,{maxItems:4});const lead=section.items?.[0];paragraph(page,lead?`Más frecuente: ${lead.label} (${lead.count}).`:'Sin casos para mostrar.',right,graphTop+18,colW,8,12);}
  });
  foot(page,++number,'Los porcentajes usan expedientes con ese motivo como base');
 }
 return doc.save();
}
module.exports={createReportPDF};
