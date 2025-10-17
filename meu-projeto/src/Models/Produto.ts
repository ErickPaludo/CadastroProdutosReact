export class Produto{
    private _id:number
    private _nome:string
    private _valor:number
    private _descricao:string
    private _validade:Date
    constructor(id:number,nome:string,valor:number,descricao:string,validade:Date){
        this._id = id
        this._valor = valor
        this._nome = nome
        this._descricao = descricao
        this._validade = validade
    }
    public get id():number{
      return this._id
    }
    public get nome():string{
      return this._nome
    }
    public get valor():number{
      return this._valor
    }
    public get descricao():string{
      return this._descricao
    }
    public get validade():Date{
      return this._validade
    }
    public ProdutoValido():boolean{
        if(this._nome && this._nome.trim() !== '' 
           && this._nome.length > 3
           && this._validade > new Date(Date.now())
           && this.valor > 0){
            return true
        }
        return false
    }
}