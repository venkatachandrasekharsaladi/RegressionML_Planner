(function () {
  "use strict";
  const D = window.REGRESSION_DATA;
  const $ = id => document.getElementById(id);
  const colors = {blue:"#47749d",teal:"#438b85",pale:"#dce8f1",grid:"#edf1f5"};
  const layout = {
    paper_bgcolor:"rgba(0,0,0,0)",plot_bgcolor:"rgba(0,0,0,0)",
    font:{family:"DM Sans, sans-serif",color:"#66758b",size:10},
    margin:{l:48,r:18,t:20,b:45},
    xaxis:{gridcolor:colors.grid,zerolinecolor:colors.grid},
    yaxis:{gridcolor:colors.grid,zerolinecolor:colors.grid}
  };
  const config={responsive:true,displayModeBar:false};
  function plot(id,traces,extra={}) {
    const el=$(id);
    if(el&&window.Plotly) Plotly.newPlot(el,traces,{...JSON.parse(JSON.stringify(layout)),...extra},config);
  }
  function fmt(n,d=4){return Number(n).toFixed(d);}
  function table(rows,cols){
    const header=cols.map(c=>`<th>${c.label}</th>`).join("");
    const body=rows.map((r,i)=>"<tr>"+cols.map(c=>{
      let v=r[c.key];
      if(c.format)v=c.format(v);
      return `<td>${v??"—"}</td>`;
    }).join("")+"</tr>").join("");
    return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  function renderTables(){
    const rows=D.experiments;
    $("leaderboard-overview").innerHTML=table(rows,[
      {key:"id",label:"Experiment"},{key:"model",label:"Model"},
      {key:"mae",label:"Validation MAE",format:fmt},
      {key:"rmse",label:"Validation RMSE",format:fmt},
      {key:"r2",label:"Validation R²",format:fmt},
      {key:"runtime",label:"Runtime",format:v=>fmt(v,3)+" s"}
    ]);
    $("experiment-table").innerHTML=table(rows,[
      {key:"id",label:"Experiment"},{key:"model",label:"Model"},
      {key:"preprocessing",label:"Preprocessing"},
      {key:"mae",label:"MAE",format:fmt},{key:"rmse",label:"RMSE",format:fmt},
      {key:"r2",label:"R²",format:fmt},{key:"runtime",label:"Runtime",format:v=>fmt(v,3)+" s"}
    ]);
  }
  function renderOverview(){
    const e=D.experiments;
    plot("overview-rmse",[{
      type:"bar",orientation:"h",x:e.map(v=>v.rmse),y:e.map(v=>v.model),
      marker:{color:e.map((v,i)=>i===0?colors.teal:colors.pale)},
      text:e.map(v=>fmt(v.rmse)),textposition:"outside",cliponaxis:false
    }],{height:300,margin:{l:150,r:55,t:12,b:30},
      xaxis:{...layout.xaxis,title:"Validation RMSE"},
      yaxis:{...layout.yaxis,autorange:"reversed",gridcolor:"rgba(0,0,0,0)"},showlegend:false});
  }
  function renderDataset(){
    const d=D.dataset;
    const known=d.knownCorrelations.map(x=>`${x.a} ↔ ${x.b}: ${x.value.toFixed(3)}`).join("<br>");
    $("dataset-correlation-note").innerHTML=`
      <div class="correlation-facts">
        <p><b>Recorded pairwise correlations</b></p>
        <p>${known}</p>
        <small>The notebook's full correlation matrix was not included in the supplied export. Only these recorded pairs are shown.</small>
      </div>`;
    $("dataset-target-note").innerHTML=`
      <div class="correlation-facts">
        <b>Target distribution data not exported</b>
        <p>MedHouseVal is capped near 5.0; approximately ${d.cappedTargetPercent}% of values were recorded at this ceiling.</p>
        <small>Export the original target values from Colab to display an exact histogram.</small>
      </div>`;
  }
  function renderExperiments(){
    const e=D.experiments;
    plot("experiment-rmse",[{
      type:"bar",x:e.map(v=>v.id),y:e.map(v=>v.rmse),
      marker:{color:e.map((v,i)=>i===0?colors.teal:colors.pale)},
      text:e.map(v=>fmt(v.rmse)),textposition:"outside",cliponaxis:false
    }],{height:300,margin:{l:48,r:18,t:15,b:40},yaxis:{...layout.yaxis,title:"RMSE"}});
    plot("experiment-mae",[{type:"bar",x:e.map(v=>v.id),y:e.map(v=>v.mae),marker:{color:colors.blue}}],
      {height:270,margin:{l:42,r:10,t:12,b:38},yaxis:{...layout.yaxis,title:"MAE"}});
    plot("experiment-r2",[{type:"bar",x:e.map(v=>v.id),y:e.map(v=>v.r2),marker:{color:colors.teal}}],
      {height:270,margin:{l:42,r:10,t:12,b:38},yaxis:{...layout.yaxis,title:"R²",range:[0,1]}});
    const runtimes=[...e].sort((a,b)=>a.runtime-b.runtime);
    plot("experiment-runtime",[{
      type:"bar",orientation:"h",x:runtimes.map(v=>v.runtime),y:runtimes.map(v=>v.id+" · "+v.model),
      marker:{color:colors.pale},text:runtimes.map(v=>fmt(v.runtime,3)+"s"),textposition:"outside",cliponaxis:false
    }],{height:300,margin:{l:185,r:55,t:12,b:35},
      xaxis:{...layout.xaxis,title:"Runtime (seconds)"},
      yaxis:{...layout.yaxis,autorange:"reversed",gridcolor:"rgba(0,0,0,0)"}});
  }
  function renderExplainability(){
    const imp=[...D.importance].sort((a,b)=>a.value-b.value);
    plot("importance-chart",[{
      type:"bar",orientation:"h",x:imp.map(v=>v.value),y:imp.map(v=>v.feature),
      marker:{color:colors.blue},error_x:{type:"data",array:imp.map(v=>v.std),visible:true}
    }],{height:310,margin:{l:100,r:22,t:10,b:35},
      xaxis:{...layout.xaxis,title:"Increase in validation RMSE when shuffled"},
      yaxis:{...layout.yaxis,gridcolor:"rgba(0,0,0,0)"}});
    $("prediction-note").innerHTML=`
      <div class="correlation-facts">
        <b>Row-level test predictions not yet exported</b>
        <p>Test-set summary: RMSE ${fmt(D.metrics.rmse)}, MAE ${fmt(D.metrics.mae)}, R² ${fmt(D.metrics.r2)}.</p>
        <small>Export test_predictions.csv from Colab to display the actual-versus-predicted scatter plot and residual distribution.</small>
      </div>`;
    $("residual-note").innerHTML=`
      <div class="correlation-facts">
        <b>Recorded residual summary</b>
        <p>Mean: ${fmt(D.metrics.residualMean)} · Standard deviation: ${fmt(D.metrics.residualStd)}</p>
        <small>Residual = actual − predicted. The negative mean indicates slight overprediction on average.</small>
      </div>`;
  }
  const renderers={overview:renderOverview,dataset:renderDataset,experiments:renderExperiments,agents:()=>{},explainability:renderExplainability};
  const rendered=new Set();
  function activate(name){
    document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
    document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===name));
    if(!rendered.has(name)){renderers[name]?.();rendered.add(name);}
    const page=$(name);
    if(page&&window.Plotly)page.querySelectorAll(".js-plotly-plot").forEach(p=>Plotly.Plots.resize(p));
  }
  document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>activate(b.dataset.page)));
  renderTables();
  activate("overview");
})();