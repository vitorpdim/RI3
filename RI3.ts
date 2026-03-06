// =======================================
// TIPOS E CLASSES 
// =======================================

type TipoCaixa = "alta" | "baixa";

class Telefone {
  ddd: string;
  numero: string;
  constructor(ddd: string, numero: string){
    this.ddd = ddd;
    this.numero = numero;
  }

  getDddCaixa(caixa: TipoCaixa): string { return caixa === "alta"?
    this.ddd.toUpperCase(): 
    this.ddd.toLowerCase();}
  getNumeroCaixa(caixa: TipoCaixa): string { return caixa === "alta"?
    this.numero.toUpperCase() : 
    this.numero.toLowerCase();}
}

// =======================================

class Endereco {
  estado: string;
  cidade: string;
  rua: string;
  numero: string;

  constructor(estado: string, cidade: string, rua: string, numero: string){
    this.estado = estado;
    this.cidade = cidade;
    this.rua = rua;
    this.numero = numero;
  }

  getEstadoCaixa(caixa: TipoCaixa):string { return caixa === "alta"? this.estado.toUpperCase(): this.estado.toLowerCase();}
  getCidadeCaixa(caixa: TipoCaixa):string { return caixa === "alta"? this.cidade.toUpperCase(): this.cidade.toLowerCase();}
  getRuaCaixa(caixa: TipoCaixa): string { return caixa === "alta"? this.rua.toUpperCase(): this.rua.toLowerCase();}
  getNumeroCaixa(caixa: TipoCaixa):string { return caixa === "alta"? this.numero.toUpperCase(): this.numero.toLowerCase();}
}

// =======================================

class Cliente {
  nome: string;
  private readonly cpf: string; 
  endereco: Endereco;
  telefones: Set<Telefone>; //aprendi hj
  constructor(nome: string, cpf: string, endereco: Endereco) {
    this.nome = nome;
    this.cpf = cpf;
    this.endereco = endereco;
    this.telefones = new Set<Telefone>();
  }

  getCpf(): string {return this.cpf;}

  getNomeCaixa(caixa: TipoCaixa): string {return caixa === "alta"?this.nome.toUpperCase():this.nome.toLowerCase();}
  getCpfCaixa(caixa: TipoCaixa): string {return caixa === "alta"?this.cpf.toUpperCase():this.cpf.toLowerCase();}
}

// =======================================

class Empresa{
  razaoSocial: string;
  nomeFantasia: string;
  private readonly cnpj: string; 
  endereco: Endereco;
  clientes: Set<Cliente>;
  telefones: Set<Telefone>;

  constructor(razaoSocial: string, nomeFantasia: string, cnpj: string, endereco: Endereco) {
    this.razaoSocial = razaoSocial;
    this.nomeFantasia = nomeFantasia;
    this.cnpj = cnpj;
    this.endereco = endereco;
    this.clientes = new Set<Cliente>();
    this.telefones = new Set<Telefone>();
  }

  getCnpj(): string {return this.cnpj;}

  getRazaoSocialCaixa(caixa: TipoCaixa): string {return caixa === "alta"?this.razaoSocial.toUpperCase() : this.razaoSocial.toLowerCase(); }
  getNomeFantasiaCaixa(caixa: TipoCaixa): string {return caixa === "alta"?this.nomeFantasia.toUpperCase() : this.nomeFantasia.toLowerCase(); }
  getCnpjCaixa(caixa: TipoCaixa): string {return caixa === "alta"?this.cnpj.toUpperCase():this.cnpj.toLowerCase(); }

  detalhe(): string {
    let desc = `Razão social: ${this.razaoSocial}\n`;
    desc += `Nome fantasia: ${this.nomeFantasia}\n`;
    
    for (const cliente of this.clientes){
      desc += `\nNome: ${cliente.nome}\n`;
      desc += `Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`;
      
      for (const tel of cliente.telefones) {
        desc += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
      }
    }
    return desc.trimEnd();
  }
}

// =======================================
// TESTES E CRIAÇÃO DOS OBJETOS
// =======================================

const enderecoEmpresa = new Endereco("SP", "São Paulo", "Av Paulista", "1000");
const empresa = new Empresa("ABC LTDA", "Mercado Online", "12.345.678/0001-90", enderecoEmpresa);

empresa.telefones.add(new Telefone("11", "33333333"));
empresa.telefones.add(new Telefone("11", "44444444"));

const dadosClientes = [
  { nome: "João", cpf: "111.111.111-11", rua: "Av Andrômeda", num: "987", ddd: "11", tel: "99999999" },
  { nome: "Gabriel", cpf: "222.222.222-22", rua: "Av Andrômeda", num: "412", ddd: "12", tel: "88888888" },
  { nome: "Barbara", cpf: "333.333.333-33", rua: "Av São João", num: "789", ddd: "13", tel: "77777777" },
  { nome: "Márcia", cpf: "444.444.444-44", rua: "Av Andromeda", num: "452", ddd: "14", tel: "66666666" },
  { nome: "Lucas", cpf: "555.555.555-55", rua: "Rua das ASJIDUYHFGLUI", num: "123", ddd: "15", tel: "55555555" }
];

for (const dados of dadosClientes){
  const endereco = new Endereco("SP", "São José dos Campos", dados.rua, dados.num);
  const cliente = new Cliente(dados.nome, dados.cpf, endereco);
  
  cliente.telefones.add(new Telefone(dados.ddd, dados.tel));
  cliente.telefones.add(new Telefone(dados.ddd, dados.tel + "1")); 
  
  empresa.clientes.add(cliente);
}

console.log("========== DETALHES DA EMPRESA E OS CLIENTES ==========\n");

console.log(empresa.detalhe());

console.log("\n====================================================");