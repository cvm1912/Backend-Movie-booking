# Backend-Movie-booking


Basic TYPESCRIPT Setup 

1.   npm init -y
2.   npm install typescript ts-node @types/node --save-dev
3.   npx tsc --init
4.   update tsconfig.json
5.   mkdir src
6.   touch server.js
7.   npm install express
8.   npm install --save-dev @types/express
9.   tsc
10.  npm install --save-dev nodemon
11.  npm start


# tsconfig.json

{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "rootDir": "./src",
    "outDir": "./dist",
    "esModuleInterop": true,
    "strict": true
  }
}

# package.json

"scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start":"nodemon --exec ts-node src/server.ts"
},