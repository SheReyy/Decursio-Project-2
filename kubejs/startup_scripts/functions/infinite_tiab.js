const StoredTimeComponent = Java.loadClass('org.mangorage.tiab.common.core.StoredTimeComponent')
const TiabReg = Java.loadClass('org.mangorage.tiab.neoforge.core.Registration')

const TIAB_MAX = 622080000
const TIAB_REFILL_AT = 600000000

global.refillTiab = (stack) => {
  if (!stack || stack.isEmpty() || stack.id !== 'tiab:time_in_a_bottle') return
  let type = TiabReg.STORED_TIME_COMPONENT.get()
  let comp = stack.get(type)
  if (!comp || comp.stored() < TIAB_REFILL_AT) {
    stack.set(type, new StoredTimeComponent(TIAB_MAX, TIAB_MAX)) // because of this line right here, it might be possible that I'll get a heart attack before I'm 30
  }
}