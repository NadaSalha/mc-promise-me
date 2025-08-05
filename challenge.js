const https = require('https')

const makePokeUrl = pokemon => `https://pokeapi.co/api/v2/pokemon/${pokemon}/`
const pikaUrl = makePokeUrl('pikachu')

// const myApiCall = (url, callback) => {
//   https
//     .get(url, resp => {
//       let data = ''
//       resp.on('data', chunk => {
//         data += chunk
//       })
//       resp.on('end', () => {
//         try {
//           callback(null, JSON.parse(data))
//         } catch (e) {
//           callback('Oops, this isn\'t JSON')
//         }
//       })
//     })
//     .on('error', err => {
//       callback(err.message)
//     })
// }

// myApiCall(pikaUrl, (err, res) => {
//   if (err) console.log(res)
//   else console.log(res)
// })

//Now let's make it a Promise

// const myPromiseApi =

//And call it here...


///challenge 1 

const myApiCall = (url) => {

  return new Promise((resolve,reject   )=>{
 https
    .get(url, resp => {
      let data = ''
      resp.on('data', chunk => {
        data += chunk
      })
      resp.on('end', () => {
          resolve(JSON.parse(data))
      })
    })
    .on('error', err => {
      reject(err.message)
    })
  })
 
}



///challenge 1

 //myApiCall(pikaUrl).then(res=> console.log(res)).catch(err=> console.log(err));





 ///challenge 2 

//  myApiCall(pikaUrl).then(res=> {
//   const firstItem = res.held_items[0].item.url;
//   return myApiCall(firstItem);
//  }).then(res=> console.log('First Item url ',res)).catch(err => console.log(err));




 ///challenge 3 
 Promise.all([
  myApiCall(makePokeUrl('bulbasaur')),
  myApiCall(makePokeUrl('charmander')),
  myApiCall(makePokeUrl('squirtle'))
 ]).then(res=>{  res.forEach(pokemon => {
    console.log(`Name: ${pokemon.name}`);
    console.log('---');
  })
}
).catch(err=> console.log(err));



