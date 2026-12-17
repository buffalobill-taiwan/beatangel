// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'W8',
    hashes: [
      '809c398466693e00e01e0e22d5a7096bf63011aa58dc4db9b46d18b870a0ea26',
    ],
  },
  {
    code: 'U5_11',
    hashes: [
      'f3f1850afb03cc95011d6ab388d6c55a339068e21cb40761576c628cc1b51a97',
      'd7aed2daf7a96629ba73eaec04eec00ed6cc65d1030ca4dddd0c3279eabc6260',
      '85981e060db7fdaf5d1a87d9a9a5709834ec9c865c33c7c54a0388819b7eb883',
    ],
  },
  {
    code: 'G5_6_6',
    hashes: [
      '492dec8525c93cc707826f3cc31b4e34700e5930c09357826299daad62119965',
      '64e397ccd9b561fd1f629281a7b4bf16196d9572a31a6fcf2fc04911eb04a36b',
      'aeb8fcef27d5766bd6f474bf6b80fe3185f590df19ad83b716d82d1572abdacd',
    ],
  },
  {
    code: 'U8_8',
    hashes: [
      '0a1824a12e5d2be51313063dcda662e42e384ac41b2a972cc6b000b40be351dc',
      '746c67895fcf26a4ecbbb754a3b7e253a98888f90bbf33e3009c7709b775e87a',
      '2743fd84cddd3a635da545c430f3f54bcf4538e489e25bdc965fad00322276ad',
    ],
  },
  {
    code: 'R6_6',
    hashes: [
      '39566611f3e6aa8564acc5226eb1bd1d13b9bd2417a06338090da4b82d24aa02',
      'be316e58dfb69c2eee6d2d992d849a8dfdc84e318ce370c60af5670dd3d70a21',
      '84eb4a29ff9ebac53c7a66e4b092f813d161089e0846e4d6ff6ccc6222b4792a',
    ],
  },
  {
    code: 'U5_7',
    hashes: [
      '224a59b332c879ea3622ffd6d8fc95a3ae9f8fdd8fe77f37fe8732d835a2a7b9',
      '4fff16ae9a1880c99d4c0c7c42655770605ce53d8bb0f15fb1a3f9ef42ac13f2',
      'e3e3e0b83636f052665ebd033f52a01dd47008c166edb1d502cc9f9358483c00',
    ],
  },
  {
    code: 'W7_5_4',
    hashes: [
      '75ea49a345fc6b91b8e61ef87688cc60e80433d2ee6b71205194874c24f7fed3',
      '450b1e2f7ab092e7be6e2b04f01b1767b5e2a5381fc640d2b676100590e60391',
      '05e3c1df84eb76f76ba3db136ac2eb7215a55f9c2725ac42b842f56f666827b5',
    ],
  },
  {
    code: 'W6_9_8',
    hashes: [
      'e3f26234d7cb309faec393c49fc27a2708e4aa0d3f025a3f81886f4c4b415e9c',
      'a7840b3a3e6d4b8616c23f3eb21b8e77bb5870d6c4420d311ae6923dd0f49414',
      '7b7a78eb988d590d707a8b971940465dbdd933039aa6c2da0c1187780e324f9b',
    ],
  },
  {
    code: 'Z5_4_6_2_7',
    hashes: [
      '9237e41d014b17e511b69b57dd0a1ac626f54de197757850ec51030b400487cd',
      '5cc301b8543a7fefe07574064d997a9661e6e9ea097c1b091face59fb0cf32a5',
      'e7dd5d57088085a361a48452cf50c50a61676b75def23cac3849abe684467c1a',
    ],
  },
  {
    code: 'Z4_5_2_6',
    hashes: [
      '4504345f33b64874b4385ea17adab5fc4286398e1d1a0d9cb4f31796433aca77',
      'caffe1a7208de0c6deec139160d92fbad81c94f5fabd16b04a8ce83aecc53a7b',
      '6a67a2e3e0c1b718b3f671416e1989644b1b16b71124f2a948d042113e08369b',
    ],
  },
  {
    code: 'U3_9_4_7',
    hashes: [
      'c950d107eb6bc045e4ddf57661874af963bba9f3088612d16a366708e7e2622b',
      '9b5d78ddae7bdbbb7afd32e9aa4d959393649f2e98cb8ceb3b220bb840bdeaea',
      '5145733ea4dd9cd2369f1055b0f62c2c9fd6bf27ad939123e8bb7dde2e29afd6',
    ],
  },
  {
    code: 'Z5_8_7',
    hashes: [
      '9e18876993170a532083597559d2de5fb810008c52137765abb75ea2c6ed29e8',
      '29f07e1755e69ce01bc05d99d0796b617fca306e36c0e31e226daa0baf8326a8',
      '0d1c5152059fea3eb70d39834ba3fe5d8ec1157720f9b7531145e76567ee0e49',
    ],
  },
  {
    code: 'Z5_3_7_8',
    hashes: [
      '101399788d622d7c6074383c977d72974a2e42fc101bced0bcb9820e9f4ea870',
      '8786966d62411d4ecb6cee2145c020a33bfb43ff3d6c456152b8f8c535574ad3',
      '8adcfe7486b4a29a8798c8b8f619d21cbd3cbd8d8389978d0aba40e06e8ff0c7',
    ],
  },
];
