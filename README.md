<h1>
    <a href="https://github.com/elizfab/portal-dev">
        <img align="center" width="40px" src=".github/assets/images/logo.png">
    </a>
    <span>Dev Portal</span>
</h1>

### Confira meu caderno de estudos:

[![portal](https://img.shields.io/badge/Portal_Dev_-_somente_com_login-F98855?style=for-the-badge&logo=ko-fi&logoColor=white)](https://admin-elizabetefabri.vercel.app/portal/)

## Sobre

Repositório de manual de estudos com documentação organizada por categorias e sistemas operacionais. Cada seção possui uma tabela de ícones clicáveis que levam aos conteúdos específicos.

## Base de Estudos & Aprendizado contínuo

<table>
  <thead>
    <tr>
        <th><h3>Frontend</h3></th>
        <th><h3>Backend</h3></th>
        <th><h3>Cloud</h3></th>
    </tr>
  </thead>
  <tbody>
    <tr align="center">
        <td>
            <a href="./documentation/frontend/" target="_blank">
                <img width="80px" height="80px" align="center" alt="Frontend" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" />
            </a>
        </td>
        <td>
            <a href="./documentation/backend/" target="_blank">
                <img width="80px" height="80px" align="center" alt="Backend" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" />
            </a>
        </td>
        <td>
            <a href="./documentation/cloud/" target="_blank">
                <img width="80px" height="80px" align="center" alt="Cloud" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" />
            </a>
        </td>
    </tr>
  </tbody>
</table>
    
> ## Manual de estudos Devops
>
> Dominando as principais plataformas e conceitos de computação em nuvem, com foco em AWS, Azure, GCP e boas práticas para infraestrutura escalável e segura.

<table>
  <thead>
    <tr>
    <th><h3>DevOps</h3></th>
    <th><h3>Containers</h3></th>
    <th><h3>Methodologies</h3></th>
    </tr>
  </thead>
  <tbody>
    <tr align="center">
    <td>
        <a href="./documentation/devops/" target="_blank">
            <img width="80px" height="80px" align="center" alt="DevOps" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" />
        </a>
    </td>
    <td>
        <a href="./documentation/containers/" target="_blank">
            <img width="80px" height="80px" align="center" alt="Containers" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" />
        </a>
    </td>
    <td>
        <a href="./documentation/methodologies/" target="_blank">
            <img width="80px" height="80px" align="center" alt="Methodologies" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/devicon/devicon-original.svg" />
        </a>
    </td>
    </tr>
  </tbody>
</table>

> ## Sistemas Operacionais
>
> Os conteúdos de instalação e configuração estão separados por SO para facilitar a consulta.

<table>
  <thead>
    <tr>
        <th><h3>Windows</h3></th>
        <th><h3>Linux</h3></th>
        <th><h3>MacBook</h3></th>
    </tr>
  </thead>
  <tbody>
    <tr align="center">
        <td>
            <a href="./documentation/operatingsystems/windows/" target="_blank">
                <img width="80px" height="80px" align="center" alt="Windows" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg" />
            </a>
        </td>
        <td>
            <a href="./documentation/operatingsystems/linux/" target="_blank">
                <img width="80px" height="80px" align="center" alt="Linux" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" />
            </a>
        </td>
        <td>
            <a href="./documentation/operatingsystems/others/" target="_blank">
                <img width="80px" height="80px" align="center" alt="Macbook" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg" />
            </a>
        </td>
    </tr>
  </tbody>
</table>

## Portal (Docusaurus)

⚠️ **Privado.** O site em [`frontend/`](./frontend/) não é mais publicado no
GitHub Pages: o CI gera o build e o publica na release `portal-build`, e o
**Admin** o serve em `/portal`, só para quem está logado
([ADR-013 do Admin](https://github.com/elizfab/admin/blob/main/docs/decisions/ADR-013-portal-dev-protegido.md)).

```bash
cd frontend
npm install
npm start      # http://localhost:3001/portal/
```

Veja [`frontend/README.md`](./frontend/README.md) para a estrutura e o modelo de página.
