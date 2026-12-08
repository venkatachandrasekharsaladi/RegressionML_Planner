// Verified summary outputs from the completed Colab notebook.
// Raw histogram bins, full correlation matrix and row-level predictions
// are intentionally omitted until exported directly from Colab.
window.REGRESSION_DATA = {
  metrics: {
    mae: 0.293842,
    rmse: 0.434357,
    r2: 0.857321,
    validationRmse: 0.467860,
    trainingRows: 17544,
    testRows: 3096,
    residualMean: -0.014014,
    residualStd: 0.434131
  },
  experiments: [
    {id:"EXP-06",model:"HistGradientBoosting",preprocessing:"None",mae:0.306705,rmse:0.467860,r2:0.831978,runtime:0.638},
    {id:"EXP-04",model:"RandomForest",preprocessing:"None",mae:0.336651,rmse:0.517142,r2:0.794717,runtime:22.869},
    {id:"EXP-05",model:"ExtraTrees",preprocessing:"None",mae:0.339002,rmse:0.522174,r2:0.790703,runtime:5.017},
    {id:"EXP-07",model:"GradientBoosting",preprocessing:"None",mae:0.365093,rmse:0.534786,r2:0.780470,runtime:7.750},
    {id:"EXP-02",model:"Ridge",preprocessing:"StandardScaler",mae:0.533449,rmse:0.735442,r2:0.584827,runtime:0.015},
    {id:"EXP-01",model:"LinearRegression",preprocessing:"StandardScaler",mae:0.533452,rmse:0.735442,r2:0.584826,runtime:0.060},
    {id:"EXP-03",model:"Ridge",preprocessing:"RobustScaler",mae:0.533422,rmse:0.735449,r2:0.584818,runtime:0.020}
  ],
  importance: [
    {feature:"Latitude",value:0.714333,std:0.006608},
    {feature:"Longitude",value:0.624000,std:0.008250},
    {feature:"MedInc",value:0.447424,std:0.007417},
    {feature:"AveOccup",value:0.192840,std:0.004213},
    {feature:"HouseAge",value:0.064028,std:0.000941},
    {feature:"AveRooms",value:0.058295,std:0.003937},
    {feature:"Population",value:0.012163,std:0.001139},
    {feature:"AveBedrms",value:0.006430,std:0.001662}
  ],
  dataset: {
    name:"California Housing",
    rows:20640,
    features:["MedInc","HouseAge","AveRooms","AveBedrms","Population","AveOccup","Latitude","Longitude"],
    target:"MedHouseVal",
    missing:0,
    duplicates:0,
    cappedTargetPercent:4.92,
    knownCorrelations:[
      {a:"AveRooms",b:"AveBedrms",value:0.846},
      {a:"Latitude",b:"Longitude",value:-0.923}
    ]
  }
};