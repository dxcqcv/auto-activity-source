
export default function checkDataExistent({data, storageName}) {
  let save
  // check type
  if(data !== null && data !=  sessionStorage.getItem(storageName)) {
    sessionStorage.setItem(storageName,data)
    save = sessionStorage.getItem(storageName) 
  } else {
    save = sessionStorage.getItem(storageName) 
  }
  return save
}