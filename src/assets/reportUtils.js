/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-21 19:14:19                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:25                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import axios from 'axios'

const pdfUrlToDataUri = async url => {
  return axios({
    method: 'GET',
    url,
    responseType: 'arraybuffer'
  }).then(
    response => {
      return pdfArraybufferToBase64(response.data)
    },
    error => {
      console.log(error)
      return '/#/exception/500'
    }
  )
}

const pdfArraybufferToBase64 = buffer => {
  let binary = ''
  const bytes = new Uint8Array(buffer)
  const len = bytes.byteLength
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return 'data:application/pdf;base64,' + window.btoa(binary)
}

export { pdfUrlToDataUri }
