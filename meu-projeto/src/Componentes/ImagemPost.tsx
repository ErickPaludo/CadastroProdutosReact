import React from "react";
import { format, addDays, setDay,setMonth, addYears,addMonths, differenceInDays, parseISO } from 'date-fns';

type Props = {
  mensagem: string; 
  ativo: boolean
};

function Teste():string{
  return `my eggs`
}
function ManipulaData(data:Date):Date{
  let datestring:string = data.toString()
  console.log(setDay(datestring,1))
  console.log(`${format(data.toString(),'dd-MM-yyyy')} / ${format(addDays(data.toString(),1),'dd-MM-yyyy')}`)
  return new Date(data.getDay(),data.getMonth() + 1,data.getFullYear()) 
}

export function ImagemPost({ mensagem,ativo }: Props) {
  return <tr>
    <p>{mensagem} - {ativo ? 'Ativo' : `Inativo`} - {Teste()} - {ManipulaData(new Date(Date.now())).toString()}</p>
    </tr>
}
