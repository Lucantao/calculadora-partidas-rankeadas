function rank(vict, derr) {

let saldovict = vict - derr;
let nivel = "";


switch(true) {
 
 case saldovict < 10:
 nivel = "Ferro";
 break;
 
 case saldovict >= 11 && saldovict <= 20:
 nivel = "Bronze";
 break;
 
 case saldovict >= 21 && saldovict <= 50:
 nivel = "Prata";
 break;
 
 case saldovict >= 51 && saldovict <= 80:
 nivel = "Ouro";
 break;
 
 case saldovict >= 81 && saldovict <= 90:
 nivel = "Diamante";
 break;
 
 case saldovict >= 91 && saldovict <= 100:
 nivel = "Lendário";
 break;
 
 case saldovict >= 101:
 nivel = "Imortal";
 break;
 
 default:
 nivel = "Sem rank";
}

return `O Herói tem saldo de ${saldovict} esta no nível de ${nivel}`
};