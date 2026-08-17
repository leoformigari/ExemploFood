import {useState} from 'react'

//Arrey de objetos contendo o estado inicial do cardapio
const cardapio=[
    {id:1,nome:"Combo 01", preco:25.00,disponivel:true,quantidade:0},
    {id:2,nome:"Combo 02", preco:35.00,disponivel:true,quantidade:0},
    {id:3,nome:"Combo 03", preco:45.00,disponivel:false,quantidade:0},
    {id:4,nome:"Combo 04", preco:55.00,disponivel:true,quantidade:0},
]   

const pedido = () => {

    const[itens,setItens]=useState(cardapio);
    const[status,setStatus]=useState("");
    const[enviar,setEnviar]=useState(false);   

    //Valor fixo adicionado ao total quando tiver itens no carrinho
    const taxaEntrega=5.00;

    const alterarQuantd=()=>{
        setItens(prev=>
            prev.map(item=>
                item.id===id?{...item,quantidade:Math.max(0,item.quantidade + valor)}: item
            )
        )
    }




  return (
    <>
      
    </>
  )
}

export default pedido
