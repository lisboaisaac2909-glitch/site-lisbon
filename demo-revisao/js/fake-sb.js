/* SÓ PARA REVISÃO VISUAL: banco de mentira, nada sai para a internet */
(function(){
var q=new URLSearchParams(location.search),MODO=q.get('modo')||'';
var hoje=new Date(),iso=function(d){return d.toISOString().slice(0,10)},mais=function(n){var d=new Date(hoje);d.setDate(d.getDate()+n);return iso(d)};
var U={id:'u1',email:'marcos@exemplo.com',user_metadata:{},app_metadata:{}};
var LONG='Oi! Seu Gmail já está liberado para testar o app da LISBON. No celular Android:\n1. Abra o link com esse mesmo Gmail: https://play.google.com/apps/testing/br.com.lisbonservice.trabalhos/exemplo-de-link-bem-comprido-sem-espacos\n2. Toque em Tornar-se testador.';
var V=[
 {id:'v1',titulo:'Carregadores – Vetor Zero',funcoes:['Carregador'],local_nome:'Vetor Zero',cidade:'São Paulo',lat:-23.55,lng:-46.70,data_inicio:mais(1),data_fim:mais(1),horario:'7:00 ate 19:00',quantidade:4,remuneracao:'R$ 160',descricao:'-Carrega no Alto da Lapa -Descarrega na Vila Madalena -Carregar todo tipo de móvel, equipamentos, ferramentas e materiais de uma produtora',status:'Aberta',uniforme:'Calça preta, camiseta preta e bota',info_extra:'',data_pagamento:mais(3),valor_diaria:160,chegada:'7:00',urgente:false,dias:[mais(1)],created_at:new Date().toISOString()},
 {id:'v2',titulo:'Carregadores – AOPM Tremembé (madrugada)',funcoes:['Carregador'],local_nome:'Rua Tenente Júlio Prado Neves, 1155 – Tremembé',cidade:'São Paulo',lat:-23.46,lng:-46.60,data_inicio:mais(6),data_fim:mais(6),horario:'00:00 às 12:00',quantidade:6,remuneracao:'R$ 170',descricao:'Desmontagem de evento',status:'Aberta',uniforme:'Calça preta, camiseta preta e tênis ou bota fechada',chegada:'00:00 (a desmontagem começa às 5h)',data_pagamento:mais(9),valor_diaria:170,urgente:true,dias:[mais(6)],created_at:new Date().toISOString()},
 {id:'v3',titulo:'Carregadores – montagem em Campinas',funcoes:['Montagem de produtos'],local_nome:'Expo Dom Pedro',cidade:'Campinas',lat:-22.85,lng:-47.06,data_inicio:mais(13),data_fim:mais(14),horario:'8:00 às 18:00',quantidade:3,remuneracao:'R$ 180',descricao:'Montagem de estande',status:'Aberta',uniforme:'Camiseta preta',data_pagamento:mais(18),valor_diaria:180,dias:[mais(13),mais(14)],created_at:new Date().toISOString()},
 {id:'v4',titulo:'Limpeza – Pinheiros',funcoes:['Limpeza'],local_nome:'Pinheiros',cidade:'São Paulo',data_inicio:mais(-6),data_fim:mais(-6),horario:'8:00 às 17:00',quantidade:2,status:'Encerrada',valor_diaria:150,data_pagamento:mais(-1),dias:[mais(-6)],created_at:new Date().toISOString()},
 {id:'v5',titulo:'Carregadores – Vetor Zero (Lapa)',funcoes:['Carregador'],local_nome:'Vetor Zero',cidade:'São Paulo',data_inicio:mais(-5),data_fim:mais(-5),horario:'7:00 às 19:00',quantidade:4,status:'Encerrada',valor_diaria:160,data_pagamento:mais(-2),dias:[mais(-5)],created_at:new Date().toISOString()}];
var CAND=[{vaga_id:'v2',candidato_id:'u1',status:'Selecionado',created_at:new Date().toISOString(),updated_at:new Date().toISOString(),compareceu:null,diarias:1,valor:170,pago:false},
 {vaga_id:'v3',candidato_id:'u1',status:'Convidado',created_at:new Date().toISOString()},
 {vaga_id:'v5',candidato_id:'u1',status:'Selecionado',compareceu:true,diarias:1,valor:160,pago:true,pago_em:mais(-2),created_at:new Date().toISOString()},
 {vaga_id:'v4',candidato_id:'u1',status:'Reserva',created_at:new Date().toISOString()}];
var CANDS=[];var nomes=['Marcos Silva','Ana Paula Souza','João Pedro Lima','Fernanda Alves','Rafael Costa','Juliana Martins'];
nomes.forEach(function(n,i){CANDS.push({id:i?'c'+i:'u1',nome:n,whatsapp:'11999990000',cidade:'São Paulo',regiao:'Zona Oeste',bairro:'Lapa',funcoes:['Carregador','Montagem de produtos','Staff de apoio'],disponibilidade:['Dias de semana','Fins de semana'],experiencia:'Feiras no São Paulo Expo e no Expo Center Norte',idiomas:['Inglês'],status:i%3?'Novo':'Aprovado',foto_path:'u1/foto.jpg',maior_de_idade:true,aceite_dados:true,aceite_whatsapp:true,aceite_email:true,created_at:new Date(Date.now()-i*864e5*3).toISOString(),updated_at:new Date().toISOString(),uf:'SP',lat:-23.52,lng:-46.70,selo_pro:i===1,bloqueado:false,genero:i%2?'Feminino':'Masculino',fotos_extra:{},aceite_termos_em:new Date().toISOString()})});
var T={
 perfis:MODO==='painel'?[{id:'u1',papel:'admin',nome:'Isaac'}]:[],
 candidatos:CANDS,
 candidatos_dados:[{id:'u1',cpf:'00000000000',data_nascimento:'1995-05-10',numero:'10',pix_chave:'00000000000',pix_tipo:'CPF'}],
 vagas:V,candidaturas:MODO==='painel'?CAND.concat([{vaga_id:'v1',candidato_id:'c1',status:'Interessado'},{vaga_id:'v1',candidato_id:'c2',status:'Interessado'},{vaga_id:'v2',candidato_id:'c3',status:'Selecionado'}]):CAND,
 recados:[{id:'r1',titulo:'Baixe o App no Play store',texto:LONG,para:null,created_at:new Date().toISOString()},{id:'r2',titulo:'Feira grande em janeiro',texto:'Vamos precisar de 40 carregadores na Expo Center Norte. Deixe seu perfil completo para ser chamado.',para:null,created_at:new Date(Date.now()-864e5*3).toISOString()}],
 notas_servico:[],mei_verificacao:[],cadastro_progresso:[],coordenadores:[{id:'c1',ativo:true,nome:'Ana Paula Souza'}],vaga_coord:[{vaga_id:'v2',coord_id:'c1'}],
 presencas:[],avaliacoes_trabalho:[],avaliacoes_coord:[],ocorrencias:[],push_estado:[],os_emitidas:[],nfse_emitidas:[],os_clientes:[],vagas_fin:[],vagas_privado:[],vaga_modelos:[],vaga_vistas:[],whatsapp_envios:[],verificacoes:[],diretoria:[{nome:'Isaac'}],nfse_certificado_info:[]};
var EQ=CANDS.slice(1,5).map(function(c){return Object.assign({},c,{status:'Selecionado',compareceu:null,foto_path:null})});
var R={sou_gestor:MODO==='painel',sou_coordenador:MODO==='coord',meu_papel:MODO==='painel'?'admin':null,meu_selo:{trabalhos:3,faltas_6m:0,avaliacoes:0,nota:null,selo:false},meus_indicados:[],
 coord_vagas:MODO==='coord'?[V[1]]:[],coord_equipe:EQ,coord_presencas:[],coord_avaliacoes:[],coord_ocorrencias:[],
 contagem_avisos:{push:62,profissionais:212,email:180,emails_hoje:14,emails_limite:250,emails_fila:0},saude_sistema:{site_ok:true,erros_24h:0},contas_sem_cadastro:[],admin_push_ativos:[],diretoria_ids:[],diretoria_lista:[],admin_contas_para_excluir:[],erros_recentes:[],admin_testadores_android:[]};
function res(d){return Promise.resolve({data:d,error:null,count:Array.isArray(d)?d.length:0,status:200})}
function Q(t){this.t=t;this.op='select';this.f=[];this.one=false;this.head=false}
['order','limit','range','neq','gt','gte','lt','lte','like','ilike','is','in','contains','overlaps','not','or','filter','match','textSearch','abortSignal','returns','csv'].forEach(function(m){Q.prototype[m]=function(){return this}});
Q.prototype.select=function(c,o){if(o&&o.head)this.head=true;return this};
['insert','update','upsert','delete'].forEach(function(m){Q.prototype[m]=function(){this.op='write';return this}});
Q.prototype.eq=function(k,v){this.f.push([k,v]);return this};
Q.prototype.maybeSingle=Q.prototype.single=function(){this.one=true;return this};
Q.prototype.then=function(a,b){var d=null;if(this.op==='select'){var f=this.f;d=(T[this.t]||[]).filter(function(r){return f.every(function(x){return !(x[0] in r)||r[x[0]]==x[1]})});if(this.one)d=d[0]||null;if(this.head)d=null}return res(d).then(a,b)};
Q.prototype.catch=function(b){return this.then(null,b)};
var SESS={user:U,access_token:'demo',refresh_token:'demo',expires_at:Math.floor(Date.now()/1000)+36000};
var client={from:function(t){return new Q(t)},rpc:function(n,a){var v=R[n];return res(v===undefined?null:v)},
 auth:{getSession:function(){return res({session:SESS})},getUser:function(){return res({user:U})},refreshSession:function(){return res({session:SESS,user:U})},onAuthStateChange:function(){return{data:{subscription:{unsubscribe:function(){}}}}},signOut:function(){return res(null)},signInWithPassword:function(){return res({session:SESS,user:U})},updateUser:function(){return res({user:U})},resetPasswordForEmail:function(){return res(null)},signUp:function(){return res(null)}},
 storage:{from:function(){return{createSignedUrl:function(){return res({signedUrl:'/demo-revisao/img/pessoa.jpg'})},createSignedUrls:function(l){return res((l||[]).map(function(x,i){return{signedUrl:i%2?'/demo-revisao/img/deitada.jpg':'/demo-revisao/img/pessoa.jpg'}}))},list:function(){return res([])},upload:function(){return res({})},remove:function(){return res([])}}}},
 functions:{invoke:function(){return res({})}},channel:function(){var c={on:function(){return c},subscribe:function(){return c}};return c},removeChannel:function(){}};
window.supabase={createClient:function(){return client}};
})();
