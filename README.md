# GitHub Colaborativo Tienda

Proyecto educativo desarrollado para practicar un flujo colaborativo utilizando Git y GitHub.

## Objetivo

Trabajar con las principales herramientas de colaboración de GitHub:

- Forks.
- Ramas independientes.
- Commits significativos.
- Pull Requests.
- Revisiones de código.
- GitHub Actions.

## Tecnologías utilizadas

- Node.js.
- TypeScript.
- Git.
- GitHub.
- GitHub Actions.

## Funcionalidades

El proyecto incorpora las siguientes funcionalidades:

- Gestión de productos.
- Gestión de clientes.

## Requisitos

Para ejecutar el proyecto es necesario tener instalado:

- Node.js.
- npm.
- Git.

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar en la carpeta del proyecto:

```bash
cd github-colaborativo-tienda
```

Instalar las dependencias:

```bash
npm ci
```

## Compilación

Para compilar el proyecto TypeScript:

```bash
npm run build
```

El código compilado se generará dentro de la carpeta:

```text
dist/
```

## Ejecución

Para ejecutar el proyecto compilado:

```bash
npm start
```

## Flujo de trabajo

Cada funcionalidad se desarrolla en una rama independiente.

Ejemplos:

```text
feature/jorge-producto
feature/jorge-cliente
```

Los cambios se incorporan a la rama principal mediante Pull Requests.

## Integración continua

El proyecto utiliza GitHub Actions para:

1. Descargar el código.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Compilar el proyecto.
5. Ejecutar el código compilado.

El workflow se ejecuta automáticamente en cada:

- Push.
- Pull Request.

## Autor

Jorge Yugsi
Instituto Superior Tecnológico Yavirac