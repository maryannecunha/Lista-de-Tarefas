var A = document.getElementById('abrir')
var F = document.getElementById('fechar')
var M = document.getElementById('menu')
var L = document.getElementById('Lista')
var CT = document.getElementById('caixatexto')
var Seta = document.getElementById('seta')
var T = document.getElementById('texto')
var S = document.querySelector('section')
let contador = 0
var tarefas = []
var lixeira = []

Seta.addEventListener('click', NovaLinha)

    //lista 
    
    function NovaLinha() {
    
    
        if (T.value.trim() == '') {
         return
         
        }
        tarefas.push({
            id: contador,
            texto: T.value
            })
        var Linha = document.createElement('div')
        var C = document.createElement('input')
        var texto = document.createElement('label')
        Linha.className = 'linha-tarefa'
        var B = document.createElement('button')
        
    
    
        C.type = 'checkbox' 
        B.textContent = 'Excluir'
        B.className = 'excluir'
        B.dataset.id = contador
        texto.textContent = T.value
        Linha.appendChild(C)
        Linha.appendChild(texto)
        Linha.appendChild(B)
        CT.appendChild(Linha)
        
        contador ++
        
        T.value = ''
        
        //Decração do texto
        
        C.addEventListener('change', trocaEstilo)

        function trocaEstilo(){
        
            if( C.checked == true) {
            texto.style.textDecoration = 'line-through'
        
            } else{
                texto.style.textDecoration = 'none'
            }
        }
    
    
        B.addEventListener('click', excluir)
        
        function excluir(){
          
            var indicie = tarefas.findIndex(t => t.id === Number(B.dataset.id))
            
            if (indicie != -1){
                lixeira.push(tarefas.splice(indicie, 1)[0])
                B.parentElement.remove()
            } 
        }
        

    }
    
    A.addEventListener('click', Abrir)
    
    function Abrir(){
        
        
        M.style.transform = 'translateX(0)'
        L.style.transform = 'translateX(300px)'
        M.style.border = '2px solid #D3D3D3'
        A.style.display = 'none'

    }
    
    F.addEventListener('click', Fechar)
    
    function Fechar(){
        
        M.style.transform = 'translateX(-300px)'
        L.style.transform = 'translateX(0)'
        M.style.border = ''
        A.style.display = ''
    }

    // Janelas do menu

    var Lx = document.getElementById('m1')
    var Cl = document.getElementById('m2')
    

    Lx.addEventListener('click', Alx)

    function Alx(){
        Lx.style.display = 'block'
    }
    Cl.addEventListener('click', Acl)

    function Acl(){
        Cl.style.display = 'block'
    }