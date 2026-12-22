/**
 * ABIs of OpenSea's SeaDrop v1 contracts, as verified on Sourcify for the Ethereum mainnet
 * deployments named on each export (https://sourcify.dev/server/v2/contract/1/<address>?fields=abi).
 * Sepolia runs the same contracts at the same addresses.
 */

/** `SeaDrop` at `0x00005EA00Ac477B1030CE78506496e8C2dE24bf5`. */
export const seaDropAbi = [
  {
    type: 'constructor',
    inputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'CreatorPayoutAddressCannotBeZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'DuplicateFeeRecipient',
    type: 'error',
    inputs: [],
  },
  {
    name: 'DuplicatePayer',
    type: 'error',
    inputs: [],
  },
  {
    name: 'FeeRecipientCannotBeZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'FeeRecipientNotAllowed',
    type: 'error',
    inputs: [],
  },
  {
    name: 'FeeRecipientNotPresent',
    type: 'error',
    inputs: [],
  },
  {
    name: 'IncorrectPayment',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'want',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidFeeBps',
    type: 'error',
    inputs: [
      {
        name: 'feeBps',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidProof',
    type: 'error',
    inputs: [],
  },
  {
    name: 'InvalidSignature',
    type: 'error',
    inputs: [
      {
        name: 'recoveredSigner',
        type: 'address',
        internalType: 'address',
      },
    ],
  },
  {
    name: 'InvalidSignedEndTime',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maximum',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidSignedFeeBps',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'minimumOrMaximum',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidSignedMaxTokenSupplyForStage',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maximum',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidSignedMaxTotalMintableByWallet',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maximum',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidSignedMintPrice',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'minimum',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidSignedStartTime',
    type: 'error',
    inputs: [
      {
        name: 'got',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'minimum',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'MintQuantityCannotBeZero',
    type: 'error',
    inputs: [],
  },
  {
    name: 'MintQuantityExceedsMaxMintedPerWallet',
    type: 'error',
    inputs: [
      {
        name: 'total',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'allowed',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'MintQuantityExceedsMaxSupply',
    type: 'error',
    inputs: [
      {
        name: 'total',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maxSupply',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'MintQuantityExceedsMaxTokenSupplyForStage',
    type: 'error',
    inputs: [
      {
        name: 'total',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maxTokenSupplyForStage',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'NotActive',
    type: 'error',
    inputs: [
      {
        name: 'currentTimestamp',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'startTimestamp',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'endTimestamp',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'OnlyINonFungibleSeaDropToken',
    type: 'error',
    inputs: [
      {
        name: 'sender',
        type: 'address',
        internalType: 'address',
      },
    ],
  },
  {
    name: 'PayerCannotBeZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'PayerNotAllowed',
    type: 'error',
    inputs: [],
  },
  {
    name: 'PayerNotPresent',
    type: 'error',
    inputs: [],
  },
  {
    name: 'SignatureAlreadyUsed',
    type: 'error',
    inputs: [],
  },
  {
    name: 'SignedMintsMustRestrictFeeRecipients',
    type: 'error',
    inputs: [],
  },
  {
    name: 'SignerCannotBeZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'SignerNotPresent',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TokenGatedDropAllowedNftTokenCannotBeDropToken',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TokenGatedDropAllowedNftTokenCannotBeZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TokenGatedDropStageNotPresent',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TokenGatedNotTokenOwner',
    type: 'error',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftToken',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftTokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'TokenGatedTokenIdAlreadyRedeemed',
    type: 'error',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftToken',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftTokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'AllowListUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'previousMerkleRoot',
        type: 'bytes32',
        indexed: true,
        internalType: 'bytes32',
      },
      {
        name: 'newMerkleRoot',
        type: 'bytes32',
        indexed: true,
        internalType: 'bytes32',
      },
      {
        name: 'publicKeyURI',
        type: 'string[]',
        indexed: false,
        internalType: 'string[]',
      },
      {
        name: 'allowListURI',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
    ],
    anonymous: false,
  },
  {
    name: 'AllowedFeeRecipientUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        indexed: true,
        internalType: 'bool',
      },
    ],
    anonymous: false,
  },
  {
    name: 'CreatorPayoutAddressUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'newPayoutAddress',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
    ],
    anonymous: false,
  },
  {
    name: 'DropURIUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'newDropURI',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
    ],
    anonymous: false,
  },
  {
    name: 'PayerUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'payer',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        indexed: true,
        internalType: 'bool',
      },
    ],
    anonymous: false,
  },
  {
    name: 'PublicDropUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'publicDrop',
        type: 'tuple',
        indexed: false,
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct PublicDrop',
      },
    ],
    anonymous: false,
  },
  {
    name: 'SeaDropMint',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'minter',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'payer',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'quantityMinted',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'unitMintPrice',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'feeBps',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'dropStageIndex',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
    anonymous: false,
  },
  {
    name: 'SignedMintValidationParamsUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'signer',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'signedMintValidationParams',
        type: 'tuple',
        indexed: false,
        components: [
          {
            name: 'minMintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxMaxTotalMintableByWallet',
            type: 'uint24',
            internalType: 'uint24',
          },
          {
            name: 'minStartTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxEndTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxMaxTokenSupplyForStage',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'minFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'maxFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
        ],
        internalType: 'struct SignedMintValidationParams',
      },
    ],
    anonymous: false,
  },
  {
    name: 'TokenGatedDropStageUpdated',
    type: 'event',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'allowedNftToken',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'dropStage',
        type: 'tuple',
        indexed: false,
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'dropStageIndex',
            type: 'uint8',
            internalType: 'uint8',
          },
          {
            name: 'maxTokenSupplyForStage',
            type: 'uint32',
            internalType: 'uint32',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct TokenGatedDropStage',
      },
    ],
    anonymous: false,
  },
  {
    name: 'getAllowListMerkleRoot',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bytes32',
        internalType: 'bytes32',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getAllowedFeeRecipients',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address[]',
        internalType: 'address[]',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getAllowedNftTokenIdIsRedeemed',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftToken',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftTokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getCreatorPayoutAddress',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getFeeRecipientIsAllowed',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getPayerIsAllowed',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'payer',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getPayers',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address[]',
        internalType: 'address[]',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getPublicDrop',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct PublicDrop',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getSignedMintValidationParams',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'signer',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'tuple',
        components: [
          {
            name: 'minMintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxMaxTotalMintableByWallet',
            type: 'uint24',
            internalType: 'uint24',
          },
          {
            name: 'minStartTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxEndTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxMaxTokenSupplyForStage',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'minFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'maxFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
        ],
        internalType: 'struct SignedMintValidationParams',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getSigners',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address[]',
        internalType: 'address[]',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getTokenGatedAllowedTokens',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address[]',
        internalType: 'address[]',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getTokenGatedDrop',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftToken',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'dropStageIndex',
            type: 'uint8',
            internalType: 'uint8',
          },
          {
            name: 'maxTokenSupplyForStage',
            type: 'uint32',
            internalType: 'uint32',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct TokenGatedDropStage',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'mintAllowList',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'minterIfNotPayer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'quantity',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'mintParams',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'startTime',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'endTime',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'dropStageIndex',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'maxTokenSupplyForStage',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'feeBps',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct MintParams',
      },
      {
        name: 'proof',
        type: 'bytes32[]',
        internalType: 'bytes32[]',
      },
    ],
    outputs: [],
    stateMutability: 'payable',
  },
  {
    name: 'mintAllowedTokenHolder',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'minterIfNotPayer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'mintParams',
        type: 'tuple',
        components: [
          {
            name: 'allowedNftToken',
            type: 'address',
            internalType: 'address',
          },
          {
            name: 'allowedNftTokenIds',
            type: 'uint256[]',
            internalType: 'uint256[]',
          },
        ],
        internalType: 'struct TokenGatedMintParams',
      },
    ],
    outputs: [],
    stateMutability: 'payable',
  },
  {
    name: 'mintPublic',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'minterIfNotPayer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'quantity',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'payable',
  },
  {
    name: 'mintSigned',
    type: 'function',
    inputs: [
      {
        name: 'nftContract',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'minterIfNotPayer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'quantity',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'mintParams',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'startTime',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'endTime',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'dropStageIndex',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'maxTokenSupplyForStage',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'feeBps',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct MintParams',
      },
      {
        name: 'salt',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'signature',
        type: 'bytes',
        internalType: 'bytes',
      },
    ],
    outputs: [],
    stateMutability: 'payable',
  },
  {
    name: 'updateAllowList',
    type: 'function',
    inputs: [
      {
        name: 'allowListData',
        type: 'tuple',
        components: [
          {
            name: 'merkleRoot',
            type: 'bytes32',
            internalType: 'bytes32',
          },
          {
            name: 'publicKeyURIs',
            type: 'string[]',
            internalType: 'string[]',
          },
          {
            name: 'allowListURI',
            type: 'string',
            internalType: 'string',
          },
        ],
        internalType: 'struct AllowListData',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateAllowedFeeRecipient',
    type: 'function',
    inputs: [
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateCreatorPayoutAddress',
    type: 'function',
    inputs: [
      {
        name: '_payoutAddress',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateDropURI',
    type: 'function',
    inputs: [
      {
        name: 'dropURI',
        type: 'string',
        internalType: 'string',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updatePayer',
    type: 'function',
    inputs: [
      {
        name: 'payer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updatePublicDrop',
    type: 'function',
    inputs: [
      {
        name: 'publicDrop',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct PublicDrop',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateSignedMintValidationParams',
    type: 'function',
    inputs: [
      {
        name: 'signer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'signedMintValidationParams',
        type: 'tuple',
        components: [
          {
            name: 'minMintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxMaxTotalMintableByWallet',
            type: 'uint24',
            internalType: 'uint24',
          },
          {
            name: 'minStartTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxEndTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxMaxTokenSupplyForStage',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'minFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'maxFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
        ],
        internalType: 'struct SignedMintValidationParams',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateTokenGatedDrop',
    type: 'function',
    inputs: [
      {
        name: 'allowedNftToken',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'dropStage',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'dropStageIndex',
            type: 'uint8',
            internalType: 'uint8',
          },
          {
            name: 'maxTokenSupplyForStage',
            type: 'uint32',
            internalType: 'uint32',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct TokenGatedDropStage',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
] as const;

/** `ERC721SeaDropCloneFactory` at `0x008EbCCaE39d001200c3003c3225ce0A00690066`. */
export const erc721SeaDropCloneFactoryAbi = [
  {
    type: 'constructor',
    inputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'DEFAULT_SEADROP',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'createClone',
    type: 'function',
    inputs: [
      {
        name: 'name',
        type: 'string',
        internalType: 'string',
      },
      {
        name: 'symbol',
        type: 'string',
        internalType: 'string',
      },
      {
        name: 'salt',
        type: 'bytes32',
        internalType: 'bytes32',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'nonpayable',
  },
  {
    name: 'seaDropCloneableUpgradeableImplementation',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
] as const;

/** `ERC721SeaDropCloneable` at `0x09a26fC8FCEF18192E267D7A6da9dFb4be81Dd6A`. */
export const erc721SeaDropCloneableAbi = [
  {
    name: 'AlreadyInitialized',
    type: 'error',
    inputs: [],
  },
  {
    name: 'ApprovalCallerNotOwnerNorApproved',
    type: 'error',
    inputs: [],
  },
  {
    name: 'ApprovalQueryForNonexistentToken',
    type: 'error',
    inputs: [],
  },
  {
    name: 'BalanceQueryForZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'CannotExceedMaxSupplyOfUint64',
    type: 'error',
    inputs: [
      {
        name: 'newMaxSupply',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'InvalidRoyaltyBasisPoints',
    type: 'error',
    inputs: [
      {
        name: 'basisPoints',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'MintERC2309QuantityExceedsLimit',
    type: 'error',
    inputs: [],
  },
  {
    name: 'MintQuantityExceedsMaxSupply',
    type: 'error',
    inputs: [
      {
        name: 'total',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maxSupply',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
  },
  {
    name: 'MintToZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'MintZeroQuantity',
    type: 'error',
    inputs: [],
  },
  {
    name: 'NewOwnerIsZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'NotNextOwner',
    type: 'error',
    inputs: [],
  },
  {
    name: 'OnlyAllowedSeaDrop',
    type: 'error',
    inputs: [],
  },
  {
    name: 'OnlyOwner',
    type: 'error',
    inputs: [],
  },
  {
    name: 'OwnerQueryForNonexistentToken',
    type: 'error',
    inputs: [],
  },
  {
    name: 'OwnershipNotInitializedForExtraData',
    type: 'error',
    inputs: [],
  },
  {
    name: 'ProvenanceHashCannotBeSetAfterMintStarted',
    type: 'error',
    inputs: [],
  },
  {
    name: 'RoyaltyAddressCannotBeZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'SameTransferValidator',
    type: 'error',
    inputs: [],
  },
  {
    name: 'SignersMismatch',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TokenGatedMismatch',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TransferCallerNotOwnerNorApproved',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TransferFromIncorrectOwner',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TransferToNonERC721ReceiverImplementer',
    type: 'error',
    inputs: [],
  },
  {
    name: 'TransferToZeroAddress',
    type: 'error',
    inputs: [],
  },
  {
    name: 'URIQueryForNonexistentToken',
    type: 'error',
    inputs: [],
  },
  {
    name: 'AllowedSeaDropUpdated',
    type: 'event',
    inputs: [
      {
        name: 'allowedSeaDrop',
        type: 'address[]',
        indexed: false,
        internalType: 'address[]',
      },
    ],
    anonymous: false,
  },
  {
    name: 'Approval',
    type: 'event',
    inputs: [
      {
        name: 'owner',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'approved',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
    ],
    anonymous: false,
  },
  {
    name: 'ApprovalForAll',
    type: 'event',
    inputs: [
      {
        name: 'owner',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'operator',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'approved',
        type: 'bool',
        indexed: false,
        internalType: 'bool',
      },
    ],
    anonymous: false,
  },
  {
    name: 'BatchMetadataUpdate',
    type: 'event',
    inputs: [
      {
        name: '_fromTokenId',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: '_toTokenId',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
    anonymous: false,
  },
  {
    name: 'ConsecutiveTransfer',
    type: 'event',
    inputs: [
      {
        name: 'fromTokenId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
      {
        name: 'toTokenId',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
      {
        name: 'from',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
    ],
    anonymous: false,
  },
  {
    name: 'ContractURIUpdated',
    type: 'event',
    inputs: [
      {
        name: 'newContractURI',
        type: 'string',
        indexed: false,
        internalType: 'string',
      },
    ],
    anonymous: false,
  },
  {
    name: 'Initialized',
    type: 'event',
    inputs: [
      {
        name: 'version',
        type: 'uint8',
        indexed: false,
        internalType: 'uint8',
      },
    ],
    anonymous: false,
  },
  {
    name: 'MaxSupplyUpdated',
    type: 'event',
    inputs: [
      {
        name: 'newMaxSupply',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
    anonymous: false,
  },
  {
    name: 'OwnershipTransferred',
    type: 'event',
    inputs: [
      {
        name: 'previousOwner',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'newOwner',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
    ],
    anonymous: false,
  },
  {
    name: 'PotentialOwnerUpdated',
    type: 'event',
    inputs: [
      {
        name: 'newPotentialAdministrator',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
    ],
    anonymous: false,
  },
  {
    name: 'ProvenanceHashUpdated',
    type: 'event',
    inputs: [
      {
        name: 'previousHash',
        type: 'bytes32',
        indexed: false,
        internalType: 'bytes32',
      },
      {
        name: 'newHash',
        type: 'bytes32',
        indexed: false,
        internalType: 'bytes32',
      },
    ],
    anonymous: false,
  },
  {
    name: 'RoyaltyInfoUpdated',
    type: 'event',
    inputs: [
      {
        name: 'receiver',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'bps',
        type: 'uint256',
        indexed: false,
        internalType: 'uint256',
      },
    ],
    anonymous: false,
  },
  {
    name: 'SeaDropTokenDeployed',
    type: 'event',
    inputs: [],
    anonymous: false,
  },
  {
    name: 'Transfer',
    type: 'event',
    inputs: [
      {
        name: 'from',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        indexed: true,
        internalType: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
        indexed: true,
        internalType: 'uint256',
      },
    ],
    anonymous: false,
  },
  {
    name: 'TransferValidatorUpdated',
    type: 'event',
    inputs: [
      {
        name: 'oldValidator',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
      {
        name: 'newValidator',
        type: 'address',
        indexed: false,
        internalType: 'address',
      },
    ],
    anonymous: false,
  },
  {
    name: 'acceptOwnership',
    type: 'function',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'approve',
    type: 'function',
    inputs: [
      {
        name: 'to',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'balanceOf',
    type: 'function',
    inputs: [
      {
        name: 'owner',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'baseURI',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'burn',
    type: 'function',
    inputs: [
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'cancelOwnershipTransfer',
    type: 'function',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'contractURI',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'emitBatchMetadataUpdate',
    type: 'function',
    inputs: [
      {
        name: 'fromTokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'toTokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'getApproved',
    type: 'function',
    inputs: [
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getMintStats',
    type: 'function',
    inputs: [
      {
        name: 'minter',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: 'minterNumMinted',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'currentTotalSupply',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: 'maxSupply',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'getTransferValidationFunction',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: 'functionSignature',
        type: 'bytes4',
        internalType: 'bytes4',
      },
      {
        name: 'isViewFunction',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'pure',
  },
  {
    name: 'getTransferValidator',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'initialize',
    type: 'function',
    inputs: [
      {
        name: '__name',
        type: 'string',
        internalType: 'string',
      },
      {
        name: '__symbol',
        type: 'string',
        internalType: 'string',
      },
      {
        name: 'allowedSeaDrop',
        type: 'address[]',
        internalType: 'address[]',
      },
      {
        name: 'initialOwner',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'isApprovedForAll',
    type: 'function',
    inputs: [
      {
        name: 'owner',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'operator',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'maxSupply',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'mintSeaDrop',
    type: 'function',
    inputs: [
      {
        name: 'minter',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'quantity',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'multiConfigure',
    type: 'function',
    inputs: [
      {
        name: 'config',
        type: 'tuple',
        components: [
          {
            name: 'maxSupply',
            type: 'uint256',
            internalType: 'uint256',
          },
          {
            name: 'baseURI',
            type: 'string',
            internalType: 'string',
          },
          {
            name: 'contractURI',
            type: 'string',
            internalType: 'string',
          },
          {
            name: 'seaDropImpl',
            type: 'address',
            internalType: 'address',
          },
          {
            name: 'publicDrop',
            type: 'tuple',
            components: [
              {
                name: 'mintPrice',
                type: 'uint80',
                internalType: 'uint80',
              },
              {
                name: 'startTime',
                type: 'uint48',
                internalType: 'uint48',
              },
              {
                name: 'endTime',
                type: 'uint48',
                internalType: 'uint48',
              },
              {
                name: 'maxTotalMintableByWallet',
                type: 'uint16',
                internalType: 'uint16',
              },
              {
                name: 'feeBps',
                type: 'uint16',
                internalType: 'uint16',
              },
              {
                name: 'restrictFeeRecipients',
                type: 'bool',
                internalType: 'bool',
              },
            ],
            internalType: 'struct PublicDrop',
          },
          {
            name: 'dropURI',
            type: 'string',
            internalType: 'string',
          },
          {
            name: 'allowListData',
            type: 'tuple',
            components: [
              {
                name: 'merkleRoot',
                type: 'bytes32',
                internalType: 'bytes32',
              },
              {
                name: 'publicKeyURIs',
                type: 'string[]',
                internalType: 'string[]',
              },
              {
                name: 'allowListURI',
                type: 'string',
                internalType: 'string',
              },
            ],
            internalType: 'struct AllowListData',
          },
          {
            name: 'creatorPayoutAddress',
            type: 'address',
            internalType: 'address',
          },
          {
            name: 'provenanceHash',
            type: 'bytes32',
            internalType: 'bytes32',
          },
          {
            name: 'allowedFeeRecipients',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'disallowedFeeRecipients',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'allowedPayers',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'disallowedPayers',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'tokenGatedAllowedNftTokens',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'tokenGatedDropStages',
            type: 'tuple[]',
            components: [
              {
                name: 'mintPrice',
                type: 'uint80',
                internalType: 'uint80',
              },
              {
                name: 'maxTotalMintableByWallet',
                type: 'uint16',
                internalType: 'uint16',
              },
              {
                name: 'startTime',
                type: 'uint48',
                internalType: 'uint48',
              },
              {
                name: 'endTime',
                type: 'uint48',
                internalType: 'uint48',
              },
              {
                name: 'dropStageIndex',
                type: 'uint8',
                internalType: 'uint8',
              },
              {
                name: 'maxTokenSupplyForStage',
                type: 'uint32',
                internalType: 'uint32',
              },
              {
                name: 'feeBps',
                type: 'uint16',
                internalType: 'uint16',
              },
              {
                name: 'restrictFeeRecipients',
                type: 'bool',
                internalType: 'bool',
              },
            ],
            internalType: 'struct TokenGatedDropStage[]',
          },
          {
            name: 'disallowedTokenGatedAllowedNftTokens',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'signers',
            type: 'address[]',
            internalType: 'address[]',
          },
          {
            name: 'signedMintValidationParams',
            type: 'tuple[]',
            components: [
              {
                name: 'minMintPrice',
                type: 'uint80',
                internalType: 'uint80',
              },
              {
                name: 'maxMaxTotalMintableByWallet',
                type: 'uint24',
                internalType: 'uint24',
              },
              {
                name: 'minStartTime',
                type: 'uint40',
                internalType: 'uint40',
              },
              {
                name: 'maxEndTime',
                type: 'uint40',
                internalType: 'uint40',
              },
              {
                name: 'maxMaxTokenSupplyForStage',
                type: 'uint40',
                internalType: 'uint40',
              },
              {
                name: 'minFeeBps',
                type: 'uint16',
                internalType: 'uint16',
              },
              {
                name: 'maxFeeBps',
                type: 'uint16',
                internalType: 'uint16',
              },
            ],
            internalType: 'struct SignedMintValidationParams[]',
          },
          {
            name: 'disallowedSigners',
            type: 'address[]',
            internalType: 'address[]',
          },
        ],
        internalType: 'struct ERC721SeaDropStructsErrorsAndEvents.MultiConfigureStruct',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'name',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'owner',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'ownerOf',
    type: 'function',
    inputs: [
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'provenanceHash',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'bytes32',
        internalType: 'bytes32',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'renounceOwnership',
    type: 'function',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'royaltyAddress',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'royaltyBasisPoints',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'royaltyInfo',
    type: 'function',
    inputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: '_salePrice',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: 'receiver',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'royaltyAmount',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'safeTransferFrom',
    type: 'function',
    inputs: [
      {
        name: 'from',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'safeTransferFrom',
    type: 'function',
    inputs: [
      {
        name: 'from',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: '_data',
        type: 'bytes',
        internalType: 'bytes',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setApprovalForAll',
    type: 'function',
    inputs: [
      {
        name: 'operator',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'approved',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setBaseURI',
    type: 'function',
    inputs: [
      {
        name: 'newBaseURI',
        type: 'string',
        internalType: 'string',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setContractURI',
    type: 'function',
    inputs: [
      {
        name: 'newContractURI',
        type: 'string',
        internalType: 'string',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setMaxSupply',
    type: 'function',
    inputs: [
      {
        name: 'newMaxSupply',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setProvenanceHash',
    type: 'function',
    inputs: [
      {
        name: 'newProvenanceHash',
        type: 'bytes32',
        internalType: 'bytes32',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setRoyaltyInfo',
    type: 'function',
    inputs: [
      {
        name: 'newInfo',
        type: 'tuple',
        components: [
          {
            name: 'royaltyAddress',
            type: 'address',
            internalType: 'address',
          },
          {
            name: 'royaltyBps',
            type: 'uint96',
            internalType: 'uint96',
          },
        ],
        internalType: 'struct ISeaDropTokenContractMetadata.RoyaltyInfo',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'setTransferValidator',
    type: 'function',
    inputs: [
      {
        name: 'newValidator',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'supportsInterface',
    type: 'function',
    inputs: [
      {
        name: 'interfaceId',
        type: 'bytes4',
        internalType: 'bytes4',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'symbol',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'tokenURI',
    type: 'function',
    inputs: [
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'totalSupply',
    type: 'function',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    name: 'transferFrom',
    type: 'function',
    inputs: [
      {
        name: 'from',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'to',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'transferOwnership',
    type: 'function',
    inputs: [
      {
        name: 'newPotentialOwner',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateAllowList',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowListData',
        type: 'tuple',
        components: [
          {
            name: 'merkleRoot',
            type: 'bytes32',
            internalType: 'bytes32',
          },
          {
            name: 'publicKeyURIs',
            type: 'string[]',
            internalType: 'string[]',
          },
          {
            name: 'allowListURI',
            type: 'string',
            internalType: 'string',
          },
        ],
        internalType: 'struct AllowListData',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateAllowedFeeRecipient',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'feeRecipient',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateAllowedSeaDrop',
    type: 'function',
    inputs: [
      {
        name: 'allowedSeaDrop',
        type: 'address[]',
        internalType: 'address[]',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateCreatorPayoutAddress',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'payoutAddress',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateDropURI',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'dropURI',
        type: 'string',
        internalType: 'string',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updatePayer',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'payer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowed',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updatePublicDrop',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'publicDrop',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct PublicDrop',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateSignedMintValidationParams',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'signer',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'signedMintValidationParams',
        type: 'tuple',
        components: [
          {
            name: 'minMintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxMaxTotalMintableByWallet',
            type: 'uint24',
            internalType: 'uint24',
          },
          {
            name: 'minStartTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxEndTime',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'maxMaxTokenSupplyForStage',
            type: 'uint40',
            internalType: 'uint40',
          },
          {
            name: 'minFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'maxFeeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
        ],
        internalType: 'struct SignedMintValidationParams',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'updateTokenGatedDrop',
    type: 'function',
    inputs: [
      {
        name: 'seaDropImpl',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'allowedNftToken',
        type: 'address',
        internalType: 'address',
      },
      {
        name: 'dropStage',
        type: 'tuple',
        components: [
          {
            name: 'mintPrice',
            type: 'uint80',
            internalType: 'uint80',
          },
          {
            name: 'maxTotalMintableByWallet',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'startTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'endTime',
            type: 'uint48',
            internalType: 'uint48',
          },
          {
            name: 'dropStageIndex',
            type: 'uint8',
            internalType: 'uint8',
          },
          {
            name: 'maxTokenSupplyForStage',
            type: 'uint32',
            internalType: 'uint32',
          },
          {
            name: 'feeBps',
            type: 'uint16',
            internalType: 'uint16',
          },
          {
            name: 'restrictFeeRecipients',
            type: 'bool',
            internalType: 'bool',
          },
        ],
        internalType: 'struct TokenGatedDropStage',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
] as const;
