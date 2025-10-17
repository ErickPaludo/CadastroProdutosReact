import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {ImagemPost} from './Componentes/ImagemPost'
import { Produto } from './Models/Produto'
import { format, addDays, setDay,setMonth, addYears,addMonths, differenceInDays, parseISO, setDate } from 'date-fns';
import { Button } from 'react-bootstrap';
import {Form} from 'react-bootstrap';
import {Table} from 'react-bootstrap';



function App() {
  const [nomeProduto,setNomeProduto] = useState<string>(``);
  const [descricao,setDescricao] = useState<string>(``);
  const [valor,setValor] = useState<number>(0);
  const [validade,setValidade] = useState(format(new Date(Date.now()),'yyyy-MM-dd'))
  const [listaProdutos,setListaProdutos] = useState<Produto[]>([])
  const [listaId,setListaId] = useState<number[]>([])

  function TextControlsExample() {
  return (
    <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Nome do produto</Form.Label>
        <Form.Control type="text" placeholder="ex: Beterraba" value={nomeProduto} onChange={(e) => setNomeProduto(e.target.value)}/>
      </Form.Group>
      
      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Descrição</Form.Label>
        <Form.Control as="textarea" placeholder='Nasce em baixo da terra' rows={3} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Valor</Form.Label>
        <Form.Control type="number" step="0,01" placeholder='0,01' value={valor} onChange={(e) => setValor(Number(e.target.value))} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Data de Validade</Form.Label>
        <Form.Control type="date"  value={validade} onChange={(e) => setValidade(e.target.value)}/>
      </Form.Group>   

       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
       <Button onClick={() => { 
      let produto:Produto = new Produto(listaProdutos.length, nomeProduto,valor,descricao,new Date(validade))
      if(produto.ProdutoValido()){
        setListaProdutos([...listaProdutos,produto])
        LimpaCampos()
        listaId.map( x => console.log(x)).join(`\n`)
      }
      else
        alert("Produto inválido!")
    }}>Cadastrar</Button>
      </Form.Group>      
    </Form>
  );
}
function DarkExample() {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
         <th> 
          <input type='checkbox' onChange={(e) => {
           setListaId([...[]])
           if(e.target.checked)
            setListaId(listaProdutos.map(x => x.id))
          }}></input>
        </th>
        <th>Nome</th>
        <th>Descricao</th>
        <th>Valor</th>
        <th>Validade</th>
        </tr>
      </thead>
     <tbody>
        {listaProdutos.map(x =>
       (
          <tr key={x.id}>
          <th>
            <input type='checkbox' checked={listaId.includes(x.id)} onChange={ (e) => {
              if(e.target.checked)
              setListaId([...listaId,x.id])
              else
              setListaId([...listaId.filter(y => y !== x.id)])
              }}></input>
          </th>
          <th>{x.nome}</th>
          <th>{x.descricao}</th>
          <th>{x.valor.toString()}</th>
          <th>{format(x.validade,'dd/MM/yyyy')}</th>
         </tr>
      ) )}
      </tbody>
    </Table>
  );
}

  return (
    <>
    {TextControlsExample()}    
    {DarkExample()}
    </>
  )
  function LimpaCampos(){
    
    setNomeProduto('')
    setDescricao('')
    setValor(0)
    setValidade(format(new Date(Date.now()),'yyyy-MM-dd'))
}
}


export default App
