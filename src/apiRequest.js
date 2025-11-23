const apiRequest=async(url='',optionsObj=null,errMsg=null)=>{
  try{
    const response=await fetch(url,optionsObj);
    if(!response.ok) throw Error("Please reload the App")
    const data = await response.json();
    return data;
  }catch(err){
    console.error("API Error:", err.message);
    errMsg = err.message;
    return errMsg;
  }finally{
    return errMsg
  }
}
export default apiRequest;