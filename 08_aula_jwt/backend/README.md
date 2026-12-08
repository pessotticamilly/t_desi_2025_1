# Bibliotecas instaláveis
* nodemon
* express
* dotenv
* mysql2
* jsonwebtoken
* cors

# Arquitetura MVC
```texto
backend/
├── src/
│   ├── config/
│   │   └── database/
│   │       ├── conexao.js
│   │       └── script.sql
│   ├── controllers/
│   │   ├── autoresController.js
│   │   ├── autoresLivrosController.js
│   │   ├── emprestimosController.js
│   │   ├── generosController.js
│   │   ├── generosLivrosController.js
│   │   ├── livrosController.js
│   │   └── usuariosController.js
│   ├── middlewares/
│   │   ├── autenticarMiddleware.js
│   │   └── autorizarMiddleware.js
│   ├── models/
│   │   ├── autoresModel.js
│   │   ├── autoresLivrosModel.js
│   │   ├── emprestimosModel.js
│   │   ├── generosModel.js
│   │   ├── generosLivrosModel.js
│   │   ├── livrosModel.js
│   │   └── usuariosModel.js
│   ├── routes/
│   │   ├── autoresRoutes.js
│   │   ├── autoresLivrosRoutes.js
│   │   ├── emprestimosRoutes.js
│   │   ├── generosRoutes.js
│   │   ├── generosLivrosRoutes.js
│   │   ├── livrosRoutes.js
│   │   └── usuariosRoutes.js
│   ├── utils/
│   │   └── security/
│   │       ├── criptografia.js
│   │       └── hash.js
│   └── server.js
├── .env
├── .env.example
└── .gitignore
```

| Diretório    | Responsabilidade                                          |
| :--          | :--                                                       |
| config/      | Configurações e conexão com recursos externos             |
| controllers/ | Receber requisições e controlar as respostas              |
| middlewares/ | Interceptar requisições antes de chegarem aos controllers |
| models/      | Comunicação com o banco de dados                          |
| routes/      | Definir endpoints e associá-los aos controllers           |
| utils/       | Funções auxiliares e reutilizáveis                        |

O diretório `middlewares/` vai diretamente dentro de `src/`, no mesmo nível de `controllers/`, `models/` e `routes/`.Os middlewares não vão na `utils/` porque eles não são simplesmente funções auxiliares: eles fazem parte do fluxo de processamento das requisições HTTP. Também não vão na `config/` pois sua função não é configurar a aplicação, mas executar verificações e controlar o fluxo das requisições.