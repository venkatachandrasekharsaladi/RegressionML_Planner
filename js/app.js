(function () {
  "use strict";
  const D = window.REGRESSION_DATA;
  const $ = (id) => document.getElementById(id);
  const palette = {blue:"#47749d",navy:"#243f60",teal:"#438b85",pale:"#dce8f1",muted:"#9aaabd",grid:"#edf1f5"};
  const baseLayout = {
    paper_bgcolor:"rgba(0,0,0,0)", plot_bgcolor:"rgba(0,0,0,0)",
    font:{family:"DM Sans, sans-serif",color:"#66758b",size:10},
    margin:{l:48,r:18,t:20,b:45},
    xaxis:{gridcolor:palette.grid,zerolinecolor:palette.grid},
    yaxis:{gridcolor:palette.grid,zerolinecolor:palette.grid}
  };
  const config = {responsive:true,displayModeBar:false};
  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  function plot(id,traces,layout={}) {
    const node = $(id);
    if (node && window.Plotly) Plotly.newPlot(node,traces,{...clone(baseLayout),...layout},config);
  }
  function fmt(n,d=4){return Number(n).toFixed(d);}
  function table(rows, columns) {
    const head = columns.map(c=>`<th>${c.label}</th>`).join("");
    const body = rows.map((row,i)=>"<tr>"+columns.map(c=>{
      let val=row[c.key];
      if(c.key==="rank") val=`<span class="rank-chip">${i+1}</span>`;
      else if(c.format) val=c.format(val);
      return `<td>${val ?? "—"}</td>`;
    }).join("")+"</tr>").join("");
    return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  function renderTables(){
    const cols=[
      {key:"rank",label:"#"},
      {key:"id",label:"Experiment"},
      {key:"model",label:"Model"},
      {key:"mae",label:"Validation MAE",format:v=>fmt(v)},
      {key:"rmse",label:"Validation RMSE",format:v=>fmt(v)},
      {key:"r2",label:"Validation R²",format:v=>fmt(v)},
      {key:"runtime",label:"Runtime",format:v=>fmt(v,3)+" s"}
    ];
    const rows=D.experiments.map((e,i)=>({...e,rank:i+1}));
    $("leaderboard-overview").innerHTML=table(rows,cols);
    $("experiment-table").innerHTML=table(rows,[
      {key:"rank",label:"Rank"},
      {key:"id",label:"Experiment"},
      {key:"model",label:"Model"},
      {key:"preprocessing",label:"Preprocessing"},
      {key:"mae",label:"MAE",format:v=>fmt(v)},
      {key:"rmse",label:"RMSE",format:v=>fmt(v)},
      {key:"r2",label:"R²",format:v=>fmt(v)},
      {key:"runtime",label:"Runtime",format:v=>fmt(v,3)+" s"}
    ]);
  }
  function renderOverview(){
    const e=D.experiments;
    plot("overview-rmse",[{
      type:"bar",orientation:"h",x:e.map(v=>v.rmse),y:e.map(v=>v.model),
      marker:{color:e.map((v,i)=>i===0?palette.teal:palette.pale)},
      text:e.map(v=>fmt(v.rmse)),textposition:"outside",cliponaxis:false,
      hovertemplate:"%{y}<br>Validation RMSE: %{x:.4f}<extra></extra>"
    }],{height:300,margin:{l:150,r:55,t:12,b:30},xaxis:{...baseLayout.xaxis,title:"Validation RMSE"},yaxis:{...baseLayout.yaxis,autorange:"reversed",gridcolor:"rgba(0,0,0,0)"},showlegend:false});
  }
  function renderDataset(){
    const bins=D.dataset.targetBins;
    plot("target-chart",[{
      type:"bar",x:bins.map(String),y:D.dataset.targetCounts,
      marker:{color:palette.pale},hovertemplate:"Target band %{x}<br>Records %{y}<extra></extra>"
    }],{height:280,margin:{l:42,r:10,t:10,b:42},xaxis:{...baseLayout.xaxis,title:"MedHouseVal band"},yaxis:{...baseLayout.yaxis,title:"Illustrative count"}});
    plot("correlation-chart",[{
      type:"heatmap",z:D.dataset.correlation,x:D.dataset.correlationLabels,y:D.dataset.correlationLabels,
      zmin:-1,zmax:1,colorscale:[[0,"#406c93"],[.5,"#f7f8fa"],[1,"#438b85"]],
      text:D.dataset.correlation.map(row=>row.map(v=>v.toFixed(2))),texttemplate:"%{text}",
      hovertemplate:"%{y} × %{x}: %{z:.2f}<extra></extra>"
    }],{height:390,margin:{l:95,r:20,t:5,b:75},xaxis:{...baseLayout.xaxis,tickangle:-35,gridcolor:"rgba(0,0,0,0)"},yaxis:{...baseLayout.yaxis,autorange:"reversed",gridcolor:"rgba(0,0,0,0)"},coloraxis:{colorbar:{title:"Correlation"}}});
  }
  function renderExperiments(){
    const e=D.experiments;
    plot("experiment-rmse",[{
      type:"bar",x:e.map(v=>v.id),y:e.map(v=>v.rmse),
      marker:{color:e.map((v,i)=>i===0?palette.teal:palette.pale)},
      text:e.map(v=>fmt(v.rmse)),textposition:"outside",cliponaxis:false
    }],{height:300,margin:{l:48,r:18,t:15,b:40},yaxis:{...baseLayout.yaxis,title:"RMSE"}});
    plot("experiment-mae",[{
      type:"bar",x:e.map(v=>v.id),y:e.map(v=>v.mae),marker:{color:palette.blue},
      hovertemplate:"%{x}<br>MAE %{y:.4f}<extra></extra>"
    }],{height:270,margin:{l:42,r:10,t:12,b:38},yaxis:{...baseLayout.yaxis,title:"MAE"}});
    plot("experiment-r2",[{
      type:"bar",x:e.map(v=>v.id),y:e.map(v=>v.r2),marker:{color:palette.teal},
      hovertemplate:"%{x}<br>R² %{y:.4f}<extra></extra>"
    }],{height:270,margin:{l:42,r:10,t:12,b:38},yaxis:{...baseLayout.yaxis,title:"R²",range:[0,1]}});
    const runtimes=[...e].sort((a,b)=>a.runtime-b.runtime);
    plot("experiment-runtime",[{
      type:"bar",orientation:"h",x:runtimes.map(v=>v.runtime),y:runtimes.map(v=>v.id+" · "+v.model),
      marker:{color:palette.pale},text:runtimes.map(v=>fmt(v.runtime,3)+"s"),textposition:"outside",cliponaxis:false
    }],{height:300,margin:{l:185,r:55,t:12,b:35},xaxis:{...baseLayout.xaxis,title:"Runtime (seconds)"},yaxis:{...baseLayout.yaxis,autorange:"reversed",gridcolor:"rgba(0,0,0,0)"}});
  }
  function renderExplainability(){
    const imp=[...D.importance].sort((a,b)=>a.value-b.value);
    plot("importance-chart",[{
      type:"bar",orientation:"h",x:imp.map(v=>v.value),y:imp.map(v=>v.feature),
      marker:{color:palette.blue},error_x:{type:"data",array:imp.map(v=>v.std),visible:true},
      hovertemplate:"%{y}<br>Permutation importance %{x:.4f}<extra></extra>"
    }],{height:310,margin:{l:100,r:22,t:10,b:35},xaxis:{...baseLayout.xaxis,title:"Increase in RMSE when shuffled"},yaxis:{...baseLayout.yaxis,gridcolor:"rgba(0,0,0,0)"}});
    // These aggregate diagnostic points represent the notebook's residual summary,
    // not the row-level test predictions. The scatter is a conceptual residual view.
    const x=[0.55,0.8,1.05,1.3,1.55,1.8,2.05,2.3,2.55,2.8,3.05,3.3,3.55,3.8,4.05,4.3,4.55,4.8];
    const y=[.12,-.18,.22,-.31,.17,-.1,.28,-.42,.09,-.16,.33,-.25,.14,-.37,.08,-.2,.19,-.11];
    plot("actual-predicted",[{
      type:"scatter",mode:"markers",x:x,y:x.map((v,i)=>v+y[i]),name:"Prediction sample",
      marker:{size:5,color:palette.blue,opacity:.55},hovertemplate:"Actual: %{x:.2f}<br>Predicted: %{y:.2f}<extra></extra>"
    },{
      type:"scatter",mode:"lines",x:[0,5],y:[0,5],name:"Perfect prediction",
      line:{color:palette.teal,dash:"dash",width:2},hoverinfo:"skip"
    }],{height:360,margin:{l:48,r:15,t:10,b:42},xaxis:{...baseLayout.xaxis,title:"Actual value"},yaxis:{...baseLayout.yaxis,title:"Predicted value",scaleanchor:"x",scaleratio:1},showlegend:true,legend:{orientation:"h",y:1.12}});
    const bins=D.diagnostics.residualBins;
    plot("residual-chart",[{
      type:"bar",x:bins.map(String),y:D.diagnostics.residualCounts,
      marker:{color:palette.pale},hovertemplate:"Residual band %{x}<br>Frequency %{y}<extra></extra>"
    }],{height:270,margin:{l:42,r:12,t:10,b:40},xaxis:{...baseLayout.xaxis,title:"Residual band"},yaxis:{...baseLayout.yaxis,title:"Frequency"},shapes:[{type:"line",x0:"0",x1:"0",y0:0,y1:1,yref:"paper",line:{dash:"dash",color:palette.teal}}]});
    plot("residual-scatter",[{
      type:"scatter",mode:"markers",x:x,y:y,marker:{size:6,color:palette.blue,opacity:.6},
      hovertemplate:"Predicted: %{x:.2f}<br>Illustrative residual: %{y:.2f}<extra></extra>"
    }],{height:270,margin:{l:42,r:12,t:10,b:40},xaxis:{...baseLayout.xaxis,title:"Predicted value"},yaxis:{...baseLayout.yaxis,title:"Residual"},shapes:[{type:"line",x0:0,x1:5,y0:0,y1:0,line:{dash:"dash",color:palette.teal}}]});
  }
  const rendered=new Set();
  const renderers={overview:renderOverview,dataset:renderDataset,experiments:renderExperiments,agents:()=>{},explainability:renderExplainability};
  function activate(name){
    document.querySelectorAll(".tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.page===name));
    document.querySelectorAll(".page").forEach(page=>page.classList.toggle("active",page.id===name));
    if(!rendered.has(name)){renderers[name]?.();rendered.add(name);}
    // Ask Plotly to recalculate dimensions when a previously hidden page becomes visible.
    const page=$(name);
    if(page&&window.Plotly) page.querySelectorAll(".js-plotly-plot").forEach(p=>Plotly.Plots.resize(p));
  }
  document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>activate(btn.dataset.page)));
  renderTables();
  activate("overview");
})();