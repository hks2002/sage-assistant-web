/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-18 17:31:32                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:53:15                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { Loading, Notify, QSpinnerBars, QInput, QBtn, QSelect, QSeparator } from 'quasar'

QBtn.props.dense = {
  type: Boolean,
  default: true
}
QBtn.props.color = {
  type: String,
  default: 'primary'
}

QSelect.props.outlined = {
  type: Boolean,
  default: true
}
QSelect.props.dense = {
  type: Boolean,
  default: true
}
QSelect.props.optionsDense = {
  type: Boolean,
  default: true
}

QInput.props.outlined = {
  type: Boolean,
  default: true
}
QInput.props.dense = {
  type: Boolean,
  default: true
}

QSeparator.props.color = {
  type: String,
  default: 'primary'
}

Loading.setDefaults({ spinner: QSpinnerBars, spinnerSize: 40 })

Notify.setDefaults({ position: 'top', textColor: 'white', html: true })
Notify.registerType('success', {
  icon: 'done',
  color: 'green'
})
Notify.registerType('fail', {
  icon: 'close',
  color: 'yellow',
  textColor: 'red'
})
Notify.registerType('error', {
  icon: 'close',
  color: 'red'
})
Notify.registerType('warn', {
  icon: 'warning',
  color: 'error'
})
Notify.registerType('info', {
  icon: 'error_outline',
  color: 'info'
})
Notify.registerType('ongoing', {
  icon: 'schedule',
  color: 'grey-8'
})
