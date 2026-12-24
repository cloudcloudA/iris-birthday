// Classic worker so MediaPipe's WASM initializer can use importScripts.
let engine
self.onmessage=async ({data})=>{
 const {frame,stamp}=data
 try{
  if(!frame){
    const {HandLandmarker,FilesetResolver}=await import('./vision.js')
    const files=await FilesetResolver.forVisionTasks(new URL('./wasm',location.href).href)
    engine=await HandLandmarker.createFromOptions(files,{
     runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.5,minTrackingConfidence:.5,
     baseOptions:{modelAssetPath:new URL('./hand.task',location.href).href,delegate:'CPU'}
    })
    self.postMessage({ready:true})
  }else{
    const result=engine.detectForVideo(frame,stamp)
    self.postMessage({landmarks:result.landmarks})
  }
 }catch(error){self.postMessage({error:error.message||'hand worker failed'})}
 finally{frame?.close()}
}
