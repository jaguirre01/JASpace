// Ejecutar con: node --test
const test=require('node:test'), assert=require('node:assert'), fs=require('node:fs'), path=require('node:path');
const raiz=path.join(__dirname,'..');
for(const f of['ilustraciones','modelo','ejemplos'])require(path.join(raiz,'js',f+'.js'));
const A=globalThis.Album;

test('el archivo de ejemplo es un álbum válido y no pierde datos al leerlo',()=>{
  const x=JSON.parse(fs.readFileSync(path.join(raiz,'datos/ejemplo.json'),'utf8'));
  assert.deepEqual(A.normalizar(x),x);
});
test('rechaza un JSON que no es un álbum',()=>{
  assert.throws(()=>A.normalizar({hola:1}),/suenos/);
  assert.throws(()=>A.normalizar({version:99,suenos:[]}),/versión/);
});
test('limpia datos extraños',()=>{
  const d=A.normalizar({suenos:[{id:'"><img>',titulo:'A',foto:'javascript:alert(1)',fecha:'2027-02-31',de:'x',pasos:[{id:'r',texto:'uno'},{id:'r',texto:'dos'},{texto:''}]},{titulo:''}]});
  const [s]=d.suenos;
  assert.equal(d.suenos.length,1);assert.match(s.id,/^[\w-]+$/);assert.equal(s.foto,'');assert.equal(s.fecha,'');assert.equal(s.de,'p1');
  assert.equal(s.pasos.length,2);assert.notEqual(s.pasos[0].id,s.pasos[1].id);
});
test('el avance sale de los pasos y un sueño cumplido vale 100',()=>{
  const p=listo=>({listo});
  assert.equal(A.avance({pasos:[]}),0);
  assert.equal(A.avance({pasos:[p(true),p(false),p(false)]}),33);
  assert.equal(A.avance({cumplido:'2027-01-01',pasos:[p(false)]}),100);
});
test('dos personas cambian cosas distintas y se conservan ambos cambios',()=>{
  let d=A.ejemplos(A.nuevo({modo:'pareja',p1:'Uno',p2:'Dos',anio:2027}));
  const [a,b]=d.suenos;
  d=A.aplicar(d,{accion:'paso',id:a.id,paso:a.pasos[1].id,listo:true});
  d=A.aplicar(d,{accion:'cumplir',id:b.id,fecha:'2027-05-01'});
  assert.equal(d.suenos[0].pasos[1].listo,true);assert.equal(d.suenos[1].cumplido,'2027-05-01');
});
test('pasar de pareja a individual no borra nada',()=>{
  const d=A.ejemplos(A.nuevo({modo:'pareja',p1:'Uno',p2:'Dos'})),n=d.suenos.length;
  const e=A.aplicar(A.copia(d),{accion:'ajustes',modo:'individual',ajustes:{}});
  assert.equal(e.suenos.length,n);assert.equal(e.suenos[0].de,'juntos');
});
