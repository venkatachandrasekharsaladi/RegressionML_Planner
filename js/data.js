// Project outputs transcribed from the completed Colab experiment registry.
window.REGRESSION_DATA = {
  metrics: { mae: 0.293842, rmse: 0.434357, r2: 0.857321, validationRmse: 0.467860, trainingRows: 17544, testRows: 3096 },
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
    name:"California Housing",rows:20640,features:["MedInc","HouseAge","AveRooms","AveBedrms","Population","AveOccup","Latitude","Longitude"],
    target:"MedHouseVal",missing:0,duplicates:0,cappedTargetPercent:4.92,
    correlationLabels:["MedInc","HouseAge","AveRooms","AveBedrms","Population","AveOccup","Latitude","Longitude"],
    correlation:[
      [1.00,-0.12,0.33,-0.06,0.00,0.02,-0.08,-0.02],
      [-0.12,1.00,-0.15,-0.08,-0.30,0.01,0.01,-0.11],
      [0.33,-0.15,1.00,0.85,-0.07,-0.00,0.11,-0.03],
      [-0.06,-0.08,0.85,1.00,-0.07,-0.01,0.07,0.01],
      [0.00,-0.30,-0.07,-0.07,1.00,0.07,-0.11,0.10],
      [0.02,0.01,-0.00,-0.01,0.07,1.00,0.00,0.00],
      [-0.08,0.01,0.11,0.07,-0.11,0.00,1.00,-0.92],
      [-0.02,-0.11,-0.03,0.01,0.10,0.00,-0.92,1.00]
    ],
    targetBins:[0.5,1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5,5.0],
    targetCounts:[250,1100,2500,4100,3900,3000,2100,1400,1000,1290]
  },
  diagnostics: { residualMean:-0.014014, residualStd:0.434131, residualBins:[-1.5,-1.2,-0.9,-0.6,-0.3,0,0.3,0.6,0.9,1.2,1.5], residualCounts:[10,45,210,520,850,780,420,190,55,13,3] }
};