"use strict";
/* Pure cart logic: no DOM dependency, reusable for both languages. */
class Cart {
  constructor(menu, settings, entries=[]) {
    this.settings=settings;
    this.products=new Map(menu.flatMap(c=>c.items.map(item=>[item.id,item])));
    this.entries=[];
    if(Array.isArray(entries)) for(const e of entries){
      if(e && typeof e.id==="string") this.add(e.id,e.qty,e.extras);
    }
  }
  details(id, extraIds=[]) {
    const product=this.products.get(id);
    if(!product) return null;
    const extras=product.extras.filter(e=>Array.isArray(extraIds)&&extraIds.includes(e.id));
    return {product, extras, key:JSON.stringify([id,extras.map(e=>e.id)]),
      unit:product.price+extras.reduce((sum,e)=>sum+e.price,0)};
  }
  add(id,qty,extraIds=[]) {
    const d=this.details(id,extraIds);
    if(!d||!Number.isInteger(qty)||qty<d.product.minQty||qty>this.settings.maxQty)return false;
    const existing=this.entries.find(e=>e.key===d.key);
    if(existing){ if(existing.qty+qty>this.settings.maxQty)return false; existing.qty+=qty; }
    else this.entries.push({id,key:d.key,qty,extras:d.extras.map(x=>x.id)});
    return true;
  }
  adjust(key,delta) {
    const e=this.entries.find(e=>e.key===key);
    if(!e||![1,-1].includes(delta))return false;
    const next=e.qty+delta;
    if(next<this.products.get(e.id).minQty||next>this.settings.maxQty)return false;
    e.qty=next;return true;
  }
  remove(key){this.entries=this.entries.filter(e=>e.key!==key);}
  clear(){this.entries=[];}
  lines(){return this.entries.map(e=>({...e,...this.details(e.id,e.extras),total:this.details(e.id,e.extras).unit*e.qty}));}
  count(){return this.entries.reduce((s,e)=>s+e.qty,0);}
  subtotal(){return this.lines().reduce((s,e)=>s+e.total,0);}
  summary(mode,zoneId){
    const subtotal=this.subtotal();
    const zone=this.settings.zones.find(z=>z.id===zoneId);
    const fee=mode==="pickup"?0:zone&&zone.fee!==null?zone.fee:null;
    return {subtotal,fee,total:fee===null?null:subtotal+fee,zone:mode==="delivery"?zone:null};
  }
  serialize(){return this.entries.map(({id,qty,extras})=>({id,qty,extras}));}
}
if(typeof module!=="undefined")module.exports=Cart;
