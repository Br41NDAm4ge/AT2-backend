const banco = [
    { n: "Ana Julia", notas: [9.5, 8.0, 10] },
    { n: "Pedro Carli", notas: [6.5, 7.0, 5.5] },
    { n: "Daniel San", notas: [10, 10, 9.5] },
    { n: "Ricardo Mazon", notas: [4.0, 5.5, 6.0] },
    { n: "Bryan Seila", notas: [7.5, 8.2, 7.0] }
];
//o codigo usa um objeto para armazenar nomes e notas dos discentes em
//um "vetor" a funcao de busca captura o testo que o usuario botou e percorre o banco de
//dados(o objeto) atraves de um laco de repeticao comparando as cadeias de caracteres para achar o
//registro correto quando o aluno e identificado o sistema calcula a media das tres
//notas e verifica se o valor e superior ou igual a sete para definir o status de aprovacao ou
//recuperacao mostrando o resultado final de forma direta na interface caso o nome nao seja
//encontrado a aplicacao retorna um aviso de erro impedindo falhas
function buscar() {
    const busca = document.getElementById('nome').value;
    const res = document.getElementById('res');
    
    for (let aluno of banco) {
        if (aluno.n.toLowerCase() === busca.toLowerCase()) {
            let media = (aluno.notas[0] + aluno.notas[1] + aluno.notas[2]) / 3;
            let status = media >= 7 ? "Aprovado" : "Recuperação";
            
            res.innerHTML = aluno.n + " - Média: " + media.toFixed(1) + " (" + status + ")";
            return; // Para a função aqui
        }
    }
    res.innerHTML = "Não encontrado";
}