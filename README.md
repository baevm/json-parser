# json-parser

Simple hand written JSON parser in TypeScript.

```bash
npm run start

// Welcome to JSON parser!
// >> {"keyOne": true, "keyTwo": false}
// { keyOne: true, keyTwo: false }

// >> {"nestedObject": {"nestedArr1": [1,2,3], "nestedArr2": [4,5,6], "nestedObj": {"value": true}}}
// {
//  nestedObject: {
//    nestedArr1: [ 1, 2, 3 ],
//    nestedArr2: [ 4, 5, 6 ],
//    nestedObj: { value: true }
//  }
// }
```
