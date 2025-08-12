export const ETH_ONE_GRAVITY_IMPLEMENT_ABI = {
  address: '0x85947890b415a098e0aE30E9963e604C081B9754',
  abi: [
    {
      inputs: [],
      stateMutability: 'nonpayable',
      type: 'constructor',
    },
    {
      inputs: [],
      name: 'AccessControlBadConfirmation',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          internalType: 'bytes32',
          name: 'neededRole',
          type: 'bytes32',
        },
      ],
      name: 'AccessControlUnauthorizedAccount',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'sender',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      name: 'ERC721IncorrectOwner',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'ERC721InsufficientApproval',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'approver',
          type: 'address',
        },
      ],
      name: 'ERC721InvalidApprover',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
      ],
      name: 'ERC721InvalidOperator',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      name: 'ERC721InvalidOwner',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'receiver',
          type: 'address',
        },
      ],
      name: 'ERC721InvalidReceiver',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'sender',
          type: 'address',
        },
      ],
      name: 'ERC721InvalidSender',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'ERC721NonexistentToken',
      type: 'error',
    },
    {
      inputs: [],
      name: 'EnforcedPause',
      type: 'error',
    },
    {
      inputs: [],
      name: 'ExpectedPause',
      type: 'error',
    },
    {
      inputs: [],
      name: 'InvalidInitialization',
      type: 'error',
    },
    {
      inputs: [],
      name: 'NotInitializing',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'qty',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'price',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'received',
          type: 'uint256',
        },
      ],
      name: 'OneGravityPurchaseInsufficientValue',
      type: 'error',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'qty',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'maxQty',
          type: 'uint256',
        },
      ],
      name: 'OneGravityPurchaseQtyExceeded',
      type: 'error',
    },
    {
      inputs: [],
      name: 'ReentrancyGuardReentrantCall',
      type: 'error',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'approved',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'Approval',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          indexed: false,
          internalType: 'bool',
          name: 'approved',
          type: 'bool',
        },
      ],
      name: 'ApprovalForAll',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256',
          name: '_fromTokenId',
          type: 'uint256',
        },
        {
          indexed: false,
          internalType: 'uint256',
          name: '_toTokenId',
          type: 'uint256',
        },
      ],
      name: 'BatchMetadataUpdate',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint64',
          name: 'version',
          type: 'uint64',
        },
      ],
      name: 'Initialized',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256',
          name: '_tokenId',
          type: 'uint256',
        },
      ],
      name: 'MetadataUpdate',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'Paused',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'enum OneGravity.EventPeriod',
          name: 'p',
          type: 'uint8',
        },
        {
          indexed: false,
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          indexed: false,
          internalType: 'uint256',
          name: 'qty',
          type: 'uint256',
        },
        {
          indexed: false,
          internalType: 'uint256',
          name: 'price',
          type: 'uint256',
        },
      ],
      name: 'Purchased',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          indexed: true,
          internalType: 'bytes32',
          name: 'previousAdminRole',
          type: 'bytes32',
        },
        {
          indexed: true,
          internalType: 'bytes32',
          name: 'newAdminRole',
          type: 'bytes32',
        },
      ],
      name: 'RoleAdminChanged',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'sender',
          type: 'address',
        },
      ],
      name: 'RoleGranted',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'sender',
          type: 'address',
        },
      ],
      name: 'RoleRevoked',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'Transfer',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'Unpaused',
      type: 'event',
    },
    {
      inputs: [],
      name: 'DEFAULT_ADMIN_ROLE',
      outputs: [
        {
          internalType: 'bytes32',
          name: '',
          type: 'bytes32',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'PAUSER_ROLE',
      outputs: [
        {
          internalType: 'bytes32',
          name: '',
          type: 'bytes32',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address[]',
          name: 'accounts',
          type: 'address[]',
        },
      ],
      name: 'addFCFSWhitelist',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address[]',
          name: 'accounts',
          type: 'address[]',
        },
      ],
      name: 'addGTDWhitelist',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'approve',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      name: 'balanceOf',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'baseURI',
      outputs: [
        {
          internalType: 'string',
          name: '',
          type: 'string',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'qty',
          type: 'uint256',
        },
      ],
      name: 'claimToTreasury',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'getApproved',
      outputs: [
        {
          internalType: 'address',
          name: '',
          type: 'address',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'getConfig',
      outputs: [
        {
          components: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'treasury',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'gtd',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'fcfs',
                  type: 'uint256',
                },
              ],
              internalType: 'struct OneGravity.Distribution',
              name: 'distribution',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'gtd',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'fcfs',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'publicSale',
                  type: 'uint256',
                },
              ],
              internalType: 'struct OneGravity.EventPeriods',
              name: 'events',
              type: 'tuple',
            },
            {
              internalType: 'uint256',
              name: 'gtdQty',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gtdPrice',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'fcfsQty',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'fcfsPrice',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'publicSalePrice',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'treasury',
              type: 'address',
            },
          ],
          internalType: 'struct OneGravity.Config',
          name: '',
          type: 'tuple',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
      ],
      name: 'getRoleAdmin',
      outputs: [
        {
          internalType: 'bytes32',
          name: '',
          type: 'bytes32',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          internalType: 'uint256',
          name: 'index',
          type: 'uint256',
        },
      ],
      name: 'getRoleMember',
      outputs: [
        {
          internalType: 'address',
          name: '',
          type: 'address',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
      ],
      name: 'getRoleMemberCount',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'grantRole',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'hasRole',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'string',
          name: 'name_',
          type: 'string',
        },
        {
          internalType: 'string',
          name: 'symbol_',
          type: 'string',
        },
        {
          components: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'treasury',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'gtd',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'fcfs',
                  type: 'uint256',
                },
              ],
              internalType: 'struct OneGravity.Distribution',
              name: 'distribution',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'gtd',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'fcfs',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'publicSale',
                  type: 'uint256',
                },
              ],
              internalType: 'struct OneGravity.EventPeriods',
              name: 'events',
              type: 'tuple',
            },
            {
              internalType: 'uint256',
              name: 'gtdQty',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gtdPrice',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'fcfsQty',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'fcfsPrice',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'publicSalePrice',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'treasury',
              type: 'address',
            },
          ],
          internalType: 'struct OneGravity.Config',
          name: 'config',
          type: 'tuple',
        },
      ],
      name: 'initialize',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
      ],
      name: 'isApprovedForAll',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'isFCFSWhitelisted',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'isGTDWhitelisted',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'name',
      outputs: [
        {
          internalType: 'string',
          name: '',
          type: 'string',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'ownerOf',
      outputs: [
        {
          internalType: 'address',
          name: '',
          type: 'address',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'pause',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [],
      name: 'paused',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'purchasable',
      outputs: [
        {
          internalType: 'enum OneGravity.EventPeriod',
          name: 'p',
          type: 'uint8',
        },
        {
          internalType: 'uint256',
          name: 'qty',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'price',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'qty',
          type: 'uint256',
        },
      ],
      name: 'purchase',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address[]',
          name: 'accounts',
          type: 'address[]',
        },
      ],
      name: 'removeFCFSWhitelist',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address[]',
          name: 'accounts',
          type: 'address[]',
        },
      ],
      name: 'removeGTDWhitelist',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          internalType: 'address',
          name: 'callerConfirmation',
          type: 'address',
        },
      ],
      name: 'renounceRole',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes32',
          name: 'role',
          type: 'bytes32',
        },
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'revokeRole',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'safeTransferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
        {
          internalType: 'bytes',
          name: 'data',
          type: 'bytes',
        },
      ],
      name: 'safeTransferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          internalType: 'bool',
          name: 'approved',
          type: 'bool',
        },
      ],
      name: 'setApprovalForAll',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'string',
          name: 'uri',
          type: 'string',
        },
      ],
      name: 'setBaseURI',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          components: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'treasury',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'gtd',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'fcfs',
                  type: 'uint256',
                },
              ],
              internalType: 'struct OneGravity.Distribution',
              name: 'distribution',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'gtd',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'fcfs',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'publicSale',
                  type: 'uint256',
                },
              ],
              internalType: 'struct OneGravity.EventPeriods',
              name: 'events',
              type: 'tuple',
            },
            {
              internalType: 'uint256',
              name: 'gtdQty',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gtdPrice',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'fcfsQty',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'fcfsPrice',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'publicSalePrice',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'treasury',
              type: 'address',
            },
          ],
          internalType: 'struct OneGravity.Config',
          name: 'config',
          type: 'tuple',
        },
      ],
      name: 'setConfig',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes4',
          name: 'interfaceId',
          type: 'bytes4',
        },
      ],
      name: 'supportsInterface',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'symbol',
      outputs: [
        {
          internalType: 'string',
          name: '',
          type: 'string',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'tokenURI',
      outputs: [
        {
          internalType: 'string',
          name: '',
          type: 'string',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'totalSupply',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'transferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [],
      name: 'treasuryClaimed',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [],
      name: 'unpause',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  transactionHash:
    '0xae633c19c8f201260bb2a6ef8b2f49e088a5cb2713a75ea12883c5885a5faa58',
  receipt: {
    to: null,
    from: '0xb44622b41C18f2D711DB1b78dccBE67781d1a7ee',
    contractAddress: '0x85947890b415a098e0aE30E9963e604C081B9754',
    transactionIndex: 123,
    gasUsed: '2814415',
    logsBloom:
      '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000100000000000000000000000000000000000004000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000800000000000000000000000080000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
    blockHash:
      '0xa89a0aa6d1b9bc751299da860614c8e7ad55fa48e34bd03fd1c10bd50b3a3ca7',
    transactionHash:
      '0xae633c19c8f201260bb2a6ef8b2f49e088a5cb2713a75ea12883c5885a5faa58',
    logs: [
      {
        transactionIndex: 123,
        blockNumber: 21993460,
        transactionHash:
          '0xae633c19c8f201260bb2a6ef8b2f49e088a5cb2713a75ea12883c5885a5faa58',
        address: '0x85947890b415a098e0aE30E9963e604C081B9754',
        topics: [
          '0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2',
        ],
        data: '0x000000000000000000000000000000000000000000000000ffffffffffffffff',
        logIndex: 860,
        blockHash:
          '0xa89a0aa6d1b9bc751299da860614c8e7ad55fa48e34bd03fd1c10bd50b3a3ca7',
      },
    ],
    blockNumber: 21993460,
    cumulativeGasUsed: '33980300',
    status: 1,
    byzantium: true,
  },
  args: [],
  numDeployments: 1,
  solcInputHash: '2921f698c66402069304cabf0baa9134',
  metadata:
    '{"compiler":{"version":"0.8.20+commit.a1b79de6"},"language":"Solidity","output":{"abi":[{"inputs":[],"stateMutability":"nonpayable","type":"constructor"},{"inputs":[],"name":"AccessControlBadConfirmation","type":"error"},{"inputs":[{"internalType":"address","name":"account","type":"address"},{"internalType":"bytes32","name":"neededRole","type":"bytes32"}],"name":"AccessControlUnauthorizedAccount","type":"error"},{"inputs":[{"internalType":"address","name":"sender","type":"address"},{"internalType":"uint256","name":"tokenId","type":"uint256"},{"internalType":"address","name":"owner","type":"address"}],"name":"ERC721IncorrectOwner","type":"error"},{"inputs":[{"internalType":"address","name":"operator","type":"address"},{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"ERC721InsufficientApproval","type":"error"},{"inputs":[{"internalType":"address","name":"approver","type":"address"}],"name":"ERC721InvalidApprover","type":"error"},{"inputs":[{"internalType":"address","name":"operator","type":"address"}],"name":"ERC721InvalidOperator","type":"error"},{"inputs":[{"internalType":"address","name":"owner","type":"address"}],"name":"ERC721InvalidOwner","type":"error"},{"inputs":[{"internalType":"address","name":"receiver","type":"address"}],"name":"ERC721InvalidReceiver","type":"error"},{"inputs":[{"internalType":"address","name":"sender","type":"address"}],"name":"ERC721InvalidSender","type":"error"},{"inputs":[{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"ERC721NonexistentToken","type":"error"},{"inputs":[],"name":"EnforcedPause","type":"error"},{"inputs":[],"name":"ExpectedPause","type":"error"},{"inputs":[],"name":"InvalidInitialization","type":"error"},{"inputs":[],"name":"NotInitializing","type":"error"},{"inputs":[{"internalType":"uint256","name":"qty","type":"uint256"},{"internalType":"uint256","name":"price","type":"uint256"},{"internalType":"uint256","name":"received","type":"uint256"}],"name":"OneGravityPurchaseInsufficientValue","type":"error"},{"inputs":[{"internalType":"uint256","name":"qty","type":"uint256"},{"internalType":"uint256","name":"maxQty","type":"uint256"}],"name":"OneGravityPurchaseQtyExceeded","type":"error"},{"inputs":[],"name":"ReentrancyGuardReentrantCall","type":"error"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"owner","type":"address"},{"indexed":true,"internalType":"address","name":"approved","type":"address"},{"indexed":true,"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"Approval","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"owner","type":"address"},{"indexed":true,"internalType":"address","name":"operator","type":"address"},{"indexed":false,"internalType":"bool","name":"approved","type":"bool"}],"name":"ApprovalForAll","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"_fromTokenId","type":"uint256"},{"indexed":false,"internalType":"uint256","name":"_toTokenId","type":"uint256"}],"name":"BatchMetadataUpdate","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint64","name":"version","type":"uint64"}],"name":"Initialized","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"_tokenId","type":"uint256"}],"name":"MetadataUpdate","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"account","type":"address"}],"name":"Paused","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"enum OneGravity.EventPeriod","name":"p","type":"uint8"},{"indexed":false,"internalType":"address","name":"account","type":"address"},{"indexed":false,"internalType":"uint256","name":"qty","type":"uint256"},{"indexed":false,"internalType":"uint256","name":"price","type":"uint256"}],"name":"Purchased","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"bytes32","name":"role","type":"bytes32"},{"indexed":true,"internalType":"bytes32","name":"previousAdminRole","type":"bytes32"},{"indexed":true,"internalType":"bytes32","name":"newAdminRole","type":"bytes32"}],"name":"RoleAdminChanged","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"bytes32","name":"role","type":"bytes32"},{"indexed":true,"internalType":"address","name":"account","type":"address"},{"indexed":true,"internalType":"address","name":"sender","type":"address"}],"name":"RoleGranted","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"bytes32","name":"role","type":"bytes32"},{"indexed":true,"internalType":"address","name":"account","type":"address"},{"indexed":true,"internalType":"address","name":"sender","type":"address"}],"name":"RoleRevoked","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"from","type":"address"},{"indexed":true,"internalType":"address","name":"to","type":"address"},{"indexed":true,"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"Transfer","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"account","type":"address"}],"name":"Unpaused","type":"event"},{"inputs":[],"name":"DEFAULT_ADMIN_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"PAUSER_ROLE","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address[]","name":"accounts","type":"address[]"}],"name":"addFCFSWhitelist","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address[]","name":"accounts","type":"address[]"}],"name":"addGTDWhitelist","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"approve","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"owner","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"baseURI","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"qty","type":"uint256"}],"name":"claimToTreasury","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"getApproved","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"getConfig","outputs":[{"components":[{"components":[{"internalType":"uint256","name":"treasury","type":"uint256"},{"internalType":"uint256","name":"gtd","type":"uint256"},{"internalType":"uint256","name":"fcfs","type":"uint256"}],"internalType":"struct OneGravity.Distribution","name":"distribution","type":"tuple"},{"components":[{"internalType":"uint256","name":"gtd","type":"uint256"},{"internalType":"uint256","name":"fcfs","type":"uint256"},{"internalType":"uint256","name":"publicSale","type":"uint256"}],"internalType":"struct OneGravity.EventPeriods","name":"events","type":"tuple"},{"internalType":"uint256","name":"gtdQty","type":"uint256"},{"internalType":"uint256","name":"gtdPrice","type":"uint256"},{"internalType":"uint256","name":"fcfsQty","type":"uint256"},{"internalType":"uint256","name":"fcfsPrice","type":"uint256"},{"internalType":"uint256","name":"publicSalePrice","type":"uint256"},{"internalType":"address","name":"treasury","type":"address"}],"internalType":"struct OneGravity.Config","name":"","type":"tuple"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"}],"name":"getRoleAdmin","outputs":[{"internalType":"bytes32","name":"","type":"bytes32"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"},{"internalType":"uint256","name":"index","type":"uint256"}],"name":"getRoleMember","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"}],"name":"getRoleMemberCount","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"},{"internalType":"address","name":"account","type":"address"}],"name":"grantRole","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"},{"internalType":"address","name":"account","type":"address"}],"name":"hasRole","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"string","name":"name_","type":"string"},{"internalType":"string","name":"symbol_","type":"string"},{"components":[{"components":[{"internalType":"uint256","name":"treasury","type":"uint256"},{"internalType":"uint256","name":"gtd","type":"uint256"},{"internalType":"uint256","name":"fcfs","type":"uint256"}],"internalType":"struct OneGravity.Distribution","name":"distribution","type":"tuple"},{"components":[{"internalType":"uint256","name":"gtd","type":"uint256"},{"internalType":"uint256","name":"fcfs","type":"uint256"},{"internalType":"uint256","name":"publicSale","type":"uint256"}],"internalType":"struct OneGravity.EventPeriods","name":"events","type":"tuple"},{"internalType":"uint256","name":"gtdQty","type":"uint256"},{"internalType":"uint256","name":"gtdPrice","type":"uint256"},{"internalType":"uint256","name":"fcfsQty","type":"uint256"},{"internalType":"uint256","name":"fcfsPrice","type":"uint256"},{"internalType":"uint256","name":"publicSalePrice","type":"uint256"},{"internalType":"address","name":"treasury","type":"address"}],"internalType":"struct OneGravity.Config","name":"config","type":"tuple"}],"name":"initialize","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"owner","type":"address"},{"internalType":"address","name":"operator","type":"address"}],"name":"isApprovedForAll","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"isFCFSWhitelisted","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"isGTDWhitelisted","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"name","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"ownerOf","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"pause","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"paused","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"purchasable","outputs":[{"internalType":"enum OneGravity.EventPeriod","name":"p","type":"uint8"},{"internalType":"uint256","name":"qty","type":"uint256"},{"internalType":"uint256","name":"price","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"qty","type":"uint256"}],"name":"purchase","outputs":[],"stateMutability":"payable","type":"function"},{"inputs":[{"internalType":"address[]","name":"accounts","type":"address[]"}],"name":"removeFCFSWhitelist","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address[]","name":"accounts","type":"address[]"}],"name":"removeGTDWhitelist","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"},{"internalType":"address","name":"callerConfirmation","type":"address"}],"name":"renounceRole","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"bytes32","name":"role","type":"bytes32"},{"internalType":"address","name":"account","type":"address"}],"name":"revokeRole","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"safeTransferFrom","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"tokenId","type":"uint256"},{"internalType":"bytes","name":"data","type":"bytes"}],"name":"safeTransferFrom","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"operator","type":"address"},{"internalType":"bool","name":"approved","type":"bool"}],"name":"setApprovalForAll","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"string","name":"uri","type":"string"}],"name":"setBaseURI","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"components":[{"components":[{"internalType":"uint256","name":"treasury","type":"uint256"},{"internalType":"uint256","name":"gtd","type":"uint256"},{"internalType":"uint256","name":"fcfs","type":"uint256"}],"internalType":"struct OneGravity.Distribution","name":"distribution","type":"tuple"},{"components":[{"internalType":"uint256","name":"gtd","type":"uint256"},{"internalType":"uint256","name":"fcfs","type":"uint256"},{"internalType":"uint256","name":"publicSale","type":"uint256"}],"internalType":"struct OneGravity.EventPeriods","name":"events","type":"tuple"},{"internalType":"uint256","name":"gtdQty","type":"uint256"},{"internalType":"uint256","name":"gtdPrice","type":"uint256"},{"internalType":"uint256","name":"fcfsQty","type":"uint256"},{"internalType":"uint256","name":"fcfsPrice","type":"uint256"},{"internalType":"uint256","name":"publicSalePrice","type":"uint256"},{"internalType":"address","name":"treasury","type":"address"}],"internalType":"struct OneGravity.Config","name":"config","type":"tuple"}],"name":"setConfig","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"bytes4","name":"interfaceId","type":"bytes4"}],"name":"supportsInterface","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"symbol","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"tokenURI","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"totalSupply","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"tokenId","type":"uint256"}],"name":"transferFrom","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"treasuryClaimed","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"unpause","outputs":[],"stateMutability":"nonpayable","type":"function"}],"devdoc":{"errors":{"AccessControlBadConfirmation()":[{"details":"The caller of a function is not the expected one. NOTE: Don\'t confuse with {AccessControlUnauthorizedAccount}."}],"AccessControlUnauthorizedAccount(address,bytes32)":[{"details":"The `account` is missing a role."}],"ERC721IncorrectOwner(address,uint256,address)":[{"details":"Indicates an error related to the ownership over a particular token. Used in transfers.","params":{"owner":"Address of the current owner of a token.","sender":"Address whose tokens are being transferred.","tokenId":"Identifier number of a token."}}],"ERC721InsufficientApproval(address,uint256)":[{"details":"Indicates a failure with the `operator`\\u2019s approval. Used in transfers.","params":{"operator":"Address that may be allowed to operate on tokens without being their owner.","tokenId":"Identifier number of a token."}}],"ERC721InvalidApprover(address)":[{"details":"Indicates a failure with the `approver` of a token to be approved. Used in approvals.","params":{"approver":"Address initiating an approval operation."}}],"ERC721InvalidOperator(address)":[{"details":"Indicates a failure with the `operator` to be approved. Used in approvals.","params":{"operator":"Address that may be allowed to operate on tokens without being their owner."}}],"ERC721InvalidOwner(address)":[{"details":"Indicates that an address can\'t be an owner. For example, `address(0)` is a forbidden owner in EIP-20. Used in balance queries.","params":{"owner":"Address of the current owner of a token."}}],"ERC721InvalidReceiver(address)":[{"details":"Indicates a failure with the token `receiver`. Used in transfers.","params":{"receiver":"Address to which tokens are being transferred."}}],"ERC721InvalidSender(address)":[{"details":"Indicates a failure with the token `sender`. Used in transfers.","params":{"sender":"Address whose tokens are being transferred."}}],"ERC721NonexistentToken(uint256)":[{"details":"Indicates a `tokenId` whose `owner` is the zero address.","params":{"tokenId":"Identifier number of a token."}}],"EnforcedPause()":[{"details":"The operation failed because the contract is paused."}],"ExpectedPause()":[{"details":"The operation failed because the contract is not paused."}],"InvalidInitialization()":[{"details":"The contract is already initialized."}],"NotInitializing()":[{"details":"The contract is not initializing."}],"ReentrancyGuardReentrantCall()":[{"details":"Unauthorized reentrant call."}]},"events":{"Approval(address,address,uint256)":{"details":"Emitted when `owner` enables `approved` to manage the `tokenId` token."},"ApprovalForAll(address,address,bool)":{"details":"Emitted when `owner` enables or disables (`approved`) `operator` to manage all of its assets."},"BatchMetadataUpdate(uint256,uint256)":{"details":"This event emits when the metadata of a range of tokens is changed. So that the third-party platforms such as NFT market could timely update the images and related attributes of the NFTs."},"Initialized(uint64)":{"details":"Triggered when the contract has been initialized or reinitialized."},"MetadataUpdate(uint256)":{"details":"This event emits when the metadata of a token is changed. So that the third-party platforms such as NFT market could timely update the images and related attributes of the NFT."},"Paused(address)":{"details":"Emitted when the pause is triggered by `account`."},"RoleAdminChanged(bytes32,bytes32,bytes32)":{"details":"Emitted when `newAdminRole` is set as ``role``\'s admin role, replacing `previousAdminRole` `DEFAULT_ADMIN_ROLE` is the starting admin for all roles, despite {RoleAdminChanged} not being emitted signaling this."},"RoleGranted(bytes32,address,address)":{"details":"Emitted when `account` is granted `role`. `sender` is the account that originated the contract call, an admin role bearer except when using {AccessControl-_setupRole}."},"RoleRevoked(bytes32,address,address)":{"details":"Emitted when `account` is revoked `role`. `sender` is the account that originated the contract call:   - if using `revokeRole`, it is the admin role bearer   - if using `renounceRole`, it is the role bearer (i.e. `account`)"},"Transfer(address,address,uint256)":{"details":"Emitted when `tokenId` token is transferred from `from` to `to`."},"Unpaused(address)":{"details":"Emitted when the pause is lifted by `account`."}},"kind":"dev","methods":{"approve(address,uint256)":{"details":"See {IERC721-approve}."},"balanceOf(address)":{"details":"See {IERC721-balanceOf}."},"getApproved(uint256)":{"details":"See {IERC721-getApproved}."},"getRoleAdmin(bytes32)":{"details":"Returns the admin role that controls `role`. See {grantRole} and {revokeRole}. To change a role\'s admin, use {_setRoleAdmin}."},"getRoleMember(bytes32,uint256)":{"details":"Returns one of the accounts that have `role`. `index` must be a value between 0 and {getRoleMemberCount}, non-inclusive. Role bearers are not sorted in any particular way, and their ordering may change at any point. WARNING: When using {getRoleMember} and {getRoleMemberCount}, make sure you perform all queries on the same block. See the following https://forum.openzeppelin.com/t/iterating-over-elements-on-enumerableset-in-openzeppelin-contracts/2296[forum post] for more information."},"getRoleMemberCount(bytes32)":{"details":"Returns the number of accounts that have `role`. Can be used together with {getRoleMember} to enumerate all bearers of a role."},"grantRole(bytes32,address)":{"details":"Grants `role` to `account`. If `account` had not been already granted `role`, emits a {RoleGranted} event. Requirements: - the caller must have ``role``\'s admin role. May emit a {RoleGranted} event."},"hasRole(bytes32,address)":{"details":"Returns `true` if `account` has been granted `role`."},"isApprovedForAll(address,address)":{"details":"See {IERC721-isApprovedForAll}."},"name()":{"details":"See {IERC721Metadata-name}."},"ownerOf(uint256)":{"details":"See {IERC721-ownerOf}."},"paused()":{"details":"Returns true if the contract is paused, and false otherwise."},"purchasable(address)":{"details":"get the purchasable quantity and price for a given account at current time.","params":{"account":"user address"},"returns":{"p":"current event period","price":"price","qty":"purchasable quantity for given account"}},"purchase(uint256)":{"details":"purchase given quantity NFTs","params":{"qty":"quantity to purchase"}},"renounceRole(bytes32,address)":{"details":"Revokes `role` from the calling account. Roles are often managed via {grantRole} and {revokeRole}: this function\'s purpose is to provide a mechanism for accounts to lose their privileges if they are compromised (such as when a trusted device is misplaced). If the calling account had been revoked `role`, emits a {RoleRevoked} event. Requirements: - the caller must be `callerConfirmation`. May emit a {RoleRevoked} event."},"revokeRole(bytes32,address)":{"details":"Revokes `role` from `account`. If `account` had been granted `role`, emits a {RoleRevoked} event. Requirements: - the caller must have ``role``\'s admin role. May emit a {RoleRevoked} event."},"safeTransferFrom(address,address,uint256)":{"details":"See {IERC721-safeTransferFrom}."},"safeTransferFrom(address,address,uint256,bytes)":{"details":"See {IERC721-safeTransferFrom}."},"setApprovalForAll(address,bool)":{"details":"See {IERC721-setApprovalForAll}."},"symbol()":{"details":"See {IERC721Metadata-symbol}."},"transferFrom(address,address,uint256)":{"details":"See {IERC721-transferFrom}."}},"version":1},"userdoc":{"kind":"user","methods":{},"version":1}},"settings":{"compilationTarget":{"contracts/OneGravity.sol":"OneGravity"},"evmVersion":"istanbul","libraries":{},"metadata":{"bytecodeHash":"ipfs","useLiteralContent":true},"optimizer":{"enabled":true,"runs":200},"remappings":[]},"sources":{"@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (access/AccessControl.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IAccessControl} from \\"@openzeppelin/contracts/access/IAccessControl.sol\\";\\nimport {ContextUpgradeable} from \\"../utils/ContextUpgradeable.sol\\";\\nimport {ERC165Upgradeable} from \\"../utils/introspection/ERC165Upgradeable.sol\\";\\nimport {Initializable} from \\"../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Contract module that allows children to implement role-based access\\n * control mechanisms. This is a lightweight version that doesn\'t allow enumerating role\\n * members except through off-chain means by accessing the contract event logs. Some\\n * applications may benefit from on-chain enumerability, for those cases see\\n * {AccessControlEnumerable}.\\n *\\n * Roles are referred to by their `bytes32` identifier. These should be exposed\\n * in the external API and be unique. The best way to achieve this is by\\n * using `public constant` hash digests:\\n *\\n * ```solidity\\n * bytes32 public constant MY_ROLE = keccak256(\\"MY_ROLE\\");\\n * ```\\n *\\n * Roles can be used to represent a set of permissions. To restrict access to a\\n * function call, use {hasRole}:\\n *\\n * ```solidity\\n * function foo() public {\\n *     require(hasRole(MY_ROLE, msg.sender));\\n *     ...\\n * }\\n * ```\\n *\\n * Roles can be granted and revoked dynamically via the {grantRole} and\\n * {revokeRole} functions. Each role has an associated admin role, and only\\n * accounts that have a role\'s admin role can call {grantRole} and {revokeRole}.\\n *\\n * By default, the admin role for all roles is `DEFAULT_ADMIN_ROLE`, which means\\n * that only accounts with this role will be able to grant or revoke other\\n * roles. More complex role relationships can be created by using\\n * {_setRoleAdmin}.\\n *\\n * WARNING: The `DEFAULT_ADMIN_ROLE` is also its own admin: it has permission to\\n * grant and revoke this role. Extra precautions should be taken to secure\\n * accounts that have been granted it. We recommend using {AccessControlDefaultAdminRules}\\n * to enforce additional security measures for this role.\\n */\\nabstract contract AccessControlUpgradeable is Initializable, ContextUpgradeable, IAccessControl, ERC165Upgradeable {\\n    struct RoleData {\\n        mapping(address account => bool) hasRole;\\n        bytes32 adminRole;\\n    }\\n\\n    bytes32 public constant DEFAULT_ADMIN_ROLE = 0x00;\\n\\n\\n    /// @custom:storage-location erc7201:openzeppelin.storage.AccessControl\\n    struct AccessControlStorage {\\n        mapping(bytes32 role => RoleData) _roles;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.AccessControl\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant AccessControlStorageLocation = 0x02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800;\\n\\n    function _getAccessControlStorage() private pure returns (AccessControlStorage storage $) {\\n        assembly {\\n            $.slot := AccessControlStorageLocation\\n        }\\n    }\\n\\n    /**\\n     * @dev Modifier that checks that an account has a specific role. Reverts\\n     * with an {AccessControlUnauthorizedAccount} error including the required role.\\n     */\\n    modifier onlyRole(bytes32 role) {\\n        _checkRole(role);\\n        _;\\n    }\\n\\n    function __AccessControl_init() internal onlyInitializing {\\n    }\\n\\n    function __AccessControl_init_unchained() internal onlyInitializing {\\n    }\\n    /**\\n     * @dev See {IERC165-supportsInterface}.\\n     */\\n    function supportsInterface(bytes4 interfaceId) public view virtual override returns (bool) {\\n        return interfaceId == type(IAccessControl).interfaceId || super.supportsInterface(interfaceId);\\n    }\\n\\n    /**\\n     * @dev Returns `true` if `account` has been granted `role`.\\n     */\\n    function hasRole(bytes32 role, address account) public view virtual returns (bool) {\\n        AccessControlStorage storage $ = _getAccessControlStorage();\\n        return $._roles[role].hasRole[account];\\n    }\\n\\n    /**\\n     * @dev Reverts with an {AccessControlUnauthorizedAccount} error if `_msgSender()`\\n     * is missing `role`. Overriding this function changes the behavior of the {onlyRole} modifier.\\n     */\\n    function _checkRole(bytes32 role) internal view virtual {\\n        _checkRole(role, _msgSender());\\n    }\\n\\n    /**\\n     * @dev Reverts with an {AccessControlUnauthorizedAccount} error if `account`\\n     * is missing `role`.\\n     */\\n    function _checkRole(bytes32 role, address account) internal view virtual {\\n        if (!hasRole(role, account)) {\\n            revert AccessControlUnauthorizedAccount(account, role);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the admin role that controls `role`. See {grantRole} and\\n     * {revokeRole}.\\n     *\\n     * To change a role\'s admin, use {_setRoleAdmin}.\\n     */\\n    function getRoleAdmin(bytes32 role) public view virtual returns (bytes32) {\\n        AccessControlStorage storage $ = _getAccessControlStorage();\\n        return $._roles[role].adminRole;\\n    }\\n\\n    /**\\n     * @dev Grants `role` to `account`.\\n     *\\n     * If `account` had not been already granted `role`, emits a {RoleGranted}\\n     * event.\\n     *\\n     * Requirements:\\n     *\\n     * - the caller must have ``role``\'s admin role.\\n     *\\n     * May emit a {RoleGranted} event.\\n     */\\n    function grantRole(bytes32 role, address account) public virtual onlyRole(getRoleAdmin(role)) {\\n        _grantRole(role, account);\\n    }\\n\\n    /**\\n     * @dev Revokes `role` from `account`.\\n     *\\n     * If `account` had been granted `role`, emits a {RoleRevoked} event.\\n     *\\n     * Requirements:\\n     *\\n     * - the caller must have ``role``\'s admin role.\\n     *\\n     * May emit a {RoleRevoked} event.\\n     */\\n    function revokeRole(bytes32 role, address account) public virtual onlyRole(getRoleAdmin(role)) {\\n        _revokeRole(role, account);\\n    }\\n\\n    /**\\n     * @dev Revokes `role` from the calling account.\\n     *\\n     * Roles are often managed via {grantRole} and {revokeRole}: this function\'s\\n     * purpose is to provide a mechanism for accounts to lose their privileges\\n     * if they are compromised (such as when a trusted device is misplaced).\\n     *\\n     * If the calling account had been revoked `role`, emits a {RoleRevoked}\\n     * event.\\n     *\\n     * Requirements:\\n     *\\n     * - the caller must be `callerConfirmation`.\\n     *\\n     * May emit a {RoleRevoked} event.\\n     */\\n    function renounceRole(bytes32 role, address callerConfirmation) public virtual {\\n        if (callerConfirmation != _msgSender()) {\\n            revert AccessControlBadConfirmation();\\n        }\\n\\n        _revokeRole(role, callerConfirmation);\\n    }\\n\\n    /**\\n     * @dev Sets `adminRole` as ``role``\'s admin role.\\n     *\\n     * Emits a {RoleAdminChanged} event.\\n     */\\n    function _setRoleAdmin(bytes32 role, bytes32 adminRole) internal virtual {\\n        AccessControlStorage storage $ = _getAccessControlStorage();\\n        bytes32 previousAdminRole = getRoleAdmin(role);\\n        $._roles[role].adminRole = adminRole;\\n        emit RoleAdminChanged(role, previousAdminRole, adminRole);\\n    }\\n\\n    /**\\n     * @dev Attempts to grant `role` to `account` and returns a boolean indicating if `role` was granted.\\n     *\\n     * Internal function without access restriction.\\n     *\\n     * May emit a {RoleGranted} event.\\n     */\\n    function _grantRole(bytes32 role, address account) internal virtual returns (bool) {\\n        AccessControlStorage storage $ = _getAccessControlStorage();\\n        if (!hasRole(role, account)) {\\n            $._roles[role].hasRole[account] = true;\\n            emit RoleGranted(role, account, _msgSender());\\n            return true;\\n        } else {\\n            return false;\\n        }\\n    }\\n\\n    /**\\n     * @dev Attempts to revoke `role` to `account` and returns a boolean indicating if `role` was revoked.\\n     *\\n     * Internal function without access restriction.\\n     *\\n     * May emit a {RoleRevoked} event.\\n     */\\n    function _revokeRole(bytes32 role, address account) internal virtual returns (bool) {\\n        AccessControlStorage storage $ = _getAccessControlStorage();\\n        if (hasRole(role, account)) {\\n            $._roles[role].hasRole[account] = false;\\n            emit RoleRevoked(role, account, _msgSender());\\n            return true;\\n        } else {\\n            return false;\\n        }\\n    }\\n}\\n","keccak256":"0x6662ec4e5cefca03eeadd073e9469df8d2944bb2ee8ec8f7622c2c46aab5f225","license":"MIT"},"@openzeppelin/contracts-upgradeable/access/extensions/AccessControlEnumerableUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (access/extensions/AccessControlEnumerable.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IAccessControlEnumerable} from \\"@openzeppelin/contracts/access/extensions/IAccessControlEnumerable.sol\\";\\nimport {AccessControlUpgradeable} from \\"../AccessControlUpgradeable.sol\\";\\nimport {EnumerableSet} from \\"@openzeppelin/contracts/utils/structs/EnumerableSet.sol\\";\\nimport {Initializable} from \\"../../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Extension of {AccessControl} that allows enumerating the members of each role.\\n */\\nabstract contract AccessControlEnumerableUpgradeable is Initializable, IAccessControlEnumerable, AccessControlUpgradeable {\\n    using EnumerableSet for EnumerableSet.AddressSet;\\n\\n    /// @custom:storage-location erc7201:openzeppelin.storage.AccessControlEnumerable\\n    struct AccessControlEnumerableStorage {\\n        mapping(bytes32 role => EnumerableSet.AddressSet) _roleMembers;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.AccessControlEnumerable\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant AccessControlEnumerableStorageLocation = 0xc1f6fe24621ce81ec5827caf0253cadb74709b061630e6b55e82371705932000;\\n\\n    function _getAccessControlEnumerableStorage() private pure returns (AccessControlEnumerableStorage storage $) {\\n        assembly {\\n            $.slot := AccessControlEnumerableStorageLocation\\n        }\\n    }\\n\\n    function __AccessControlEnumerable_init() internal onlyInitializing {\\n    }\\n\\n    function __AccessControlEnumerable_init_unchained() internal onlyInitializing {\\n    }\\n    /**\\n     * @dev See {IERC165-supportsInterface}.\\n     */\\n    function supportsInterface(bytes4 interfaceId) public view virtual override returns (bool) {\\n        return interfaceId == type(IAccessControlEnumerable).interfaceId || super.supportsInterface(interfaceId);\\n    }\\n\\n    /**\\n     * @dev Returns one of the accounts that have `role`. `index` must be a\\n     * value between 0 and {getRoleMemberCount}, non-inclusive.\\n     *\\n     * Role bearers are not sorted in any particular way, and their ordering may\\n     * change at any point.\\n     *\\n     * WARNING: When using {getRoleMember} and {getRoleMemberCount}, make sure\\n     * you perform all queries on the same block. See the following\\n     * https://forum.openzeppelin.com/t/iterating-over-elements-on-enumerableset-in-openzeppelin-contracts/2296[forum post]\\n     * for more information.\\n     */\\n    function getRoleMember(bytes32 role, uint256 index) public view virtual returns (address) {\\n        AccessControlEnumerableStorage storage $ = _getAccessControlEnumerableStorage();\\n        return $._roleMembers[role].at(index);\\n    }\\n\\n    /**\\n     * @dev Returns the number of accounts that have `role`. Can be used\\n     * together with {getRoleMember} to enumerate all bearers of a role.\\n     */\\n    function getRoleMemberCount(bytes32 role) public view virtual returns (uint256) {\\n        AccessControlEnumerableStorage storage $ = _getAccessControlEnumerableStorage();\\n        return $._roleMembers[role].length();\\n    }\\n\\n    /**\\n     * @dev Overload {AccessControl-_grantRole} to track enumerable memberships\\n     */\\n    function _grantRole(bytes32 role, address account) internal virtual override returns (bool) {\\n        AccessControlEnumerableStorage storage $ = _getAccessControlEnumerableStorage();\\n        bool granted = super._grantRole(role, account);\\n        if (granted) {\\n            $._roleMembers[role].add(account);\\n        }\\n        return granted;\\n    }\\n\\n    /**\\n     * @dev Overload {AccessControl-_revokeRole} to track enumerable memberships\\n     */\\n    function _revokeRole(bytes32 role, address account) internal virtual override returns (bool) {\\n        AccessControlEnumerableStorage storage $ = _getAccessControlEnumerableStorage();\\n        bool revoked = super._revokeRole(role, account);\\n        if (revoked) {\\n            $._roleMembers[role].remove(account);\\n        }\\n        return revoked;\\n    }\\n}\\n","keccak256":"0xc603154d2a4d8f88d4d3c11090a8224f572c4b1f8baced3ea46cdec49f4674ee","license":"MIT"},"@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (proxy/utils/Initializable.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev This is a base contract to aid in writing upgradeable contracts, or any kind of contract that will be deployed\\n * behind a proxy. Since proxied contracts do not make use of a constructor, it\'s common to move constructor logic to an\\n * external initializer function, usually called `initialize`. It then becomes necessary to protect this initializer\\n * function so it can only be called once. The {initializer} modifier provided by this contract will have this effect.\\n *\\n * The initialization functions use a version number. Once a version number is used, it is consumed and cannot be\\n * reused. This mechanism prevents re-execution of each \\"step\\" but allows the creation of new initialization steps in\\n * case an upgrade adds a module that needs to be initialized.\\n *\\n * For example:\\n *\\n * [.hljs-theme-light.nopadding]\\n * ```solidity\\n * contract MyToken is ERC20Upgradeable {\\n *     function initialize() initializer public {\\n *         __ERC20_init(\\"MyToken\\", \\"MTK\\");\\n *     }\\n * }\\n *\\n * contract MyTokenV2 is MyToken, ERC20PermitUpgradeable {\\n *     function initializeV2() reinitializer(2) public {\\n *         __ERC20Permit_init(\\"MyToken\\");\\n *     }\\n * }\\n * ```\\n *\\n * TIP: To avoid leaving the proxy in an uninitialized state, the initializer function should be called as early as\\n * possible by providing the encoded function call as the `_data` argument to {ERC1967Proxy-constructor}.\\n *\\n * CAUTION: When used with inheritance, manual care must be taken to not invoke a parent initializer twice, or to ensure\\n * that all initializers are idempotent. This is not verified automatically as constructors are by Solidity.\\n *\\n * [CAUTION]\\n * ====\\n * Avoid leaving a contract uninitialized.\\n *\\n * An uninitialized contract can be taken over by an attacker. This applies to both a proxy and its implementation\\n * contract, which may impact the proxy. To prevent the implementation contract from being used, you should invoke\\n * the {_disableInitializers} function in the constructor to automatically lock it when it is deployed:\\n *\\n * [.hljs-theme-light.nopadding]\\n * ```\\n * /// @custom:oz-upgrades-unsafe-allow constructor\\n * constructor() {\\n *     _disableInitializers();\\n * }\\n * ```\\n * ====\\n */\\nabstract contract Initializable {\\n    /**\\n     * @dev Storage of the initializable contract.\\n     *\\n     * It\'s implemented on a custom ERC-7201 namespace to reduce the risk of storage collisions\\n     * when using with upgradeable contracts.\\n     *\\n     * @custom:storage-location erc7201:openzeppelin.storage.Initializable\\n     */\\n    struct InitializableStorage {\\n        /**\\n         * @dev Indicates that the contract has been initialized.\\n         */\\n        uint64 _initialized;\\n        /**\\n         * @dev Indicates that the contract is in the process of being initialized.\\n         */\\n        bool _initializing;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.Initializable\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant INITIALIZABLE_STORAGE = 0xf0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00;\\n\\n    /**\\n     * @dev The contract is already initialized.\\n     */\\n    error InvalidInitialization();\\n\\n    /**\\n     * @dev The contract is not initializing.\\n     */\\n    error NotInitializing();\\n\\n    /**\\n     * @dev Triggered when the contract has been initialized or reinitialized.\\n     */\\n    event Initialized(uint64 version);\\n\\n    /**\\n     * @dev A modifier that defines a protected initializer function that can be invoked at most once. In its scope,\\n     * `onlyInitializing` functions can be used to initialize parent contracts.\\n     *\\n     * Similar to `reinitializer(1)`, except that in the context of a constructor an `initializer` may be invoked any\\n     * number of times. This behavior in the constructor can be useful during testing and is not expected to be used in\\n     * production.\\n     *\\n     * Emits an {Initialized} event.\\n     */\\n    modifier initializer() {\\n        // solhint-disable-next-line var-name-mixedcase\\n        InitializableStorage storage $ = _getInitializableStorage();\\n\\n        // Cache values to avoid duplicated sloads\\n        bool isTopLevelCall = !$._initializing;\\n        uint64 initialized = $._initialized;\\n\\n        // Allowed calls:\\n        // - initialSetup: the contract is not in the initializing state and no previous version was\\n        //                 initialized\\n        // - construction: the contract is initialized at version 1 (no reininitialization) and the\\n        //                 current contract is just being deployed\\n        bool initialSetup = initialized == 0 && isTopLevelCall;\\n        bool construction = initialized == 1 && address(this).code.length == 0;\\n\\n        if (!initialSetup && !construction) {\\n            revert InvalidInitialization();\\n        }\\n        $._initialized = 1;\\n        if (isTopLevelCall) {\\n            $._initializing = true;\\n        }\\n        _;\\n        if (isTopLevelCall) {\\n            $._initializing = false;\\n            emit Initialized(1);\\n        }\\n    }\\n\\n    /**\\n     * @dev A modifier that defines a protected reinitializer function that can be invoked at most once, and only if the\\n     * contract hasn\'t been initialized to a greater version before. In its scope, `onlyInitializing` functions can be\\n     * used to initialize parent contracts.\\n     *\\n     * A reinitializer may be used after the original initialization step. This is essential to configure modules that\\n     * are added through upgrades and that require initialization.\\n     *\\n     * When `version` is 1, this modifier is similar to `initializer`, except that functions marked with `reinitializer`\\n     * cannot be nested. If one is invoked in the context of another, execution will revert.\\n     *\\n     * Note that versions can jump in increments greater than 1; this implies that if multiple reinitializers coexist in\\n     * a contract, executing them in the right order is up to the developer or operator.\\n     *\\n     * WARNING: Setting the version to 2**64 - 1 will prevent any future reinitialization.\\n     *\\n     * Emits an {Initialized} event.\\n     */\\n    modifier reinitializer(uint64 version) {\\n        // solhint-disable-next-line var-name-mixedcase\\n        InitializableStorage storage $ = _getInitializableStorage();\\n\\n        if ($._initializing || $._initialized >= version) {\\n            revert InvalidInitialization();\\n        }\\n        $._initialized = version;\\n        $._initializing = true;\\n        _;\\n        $._initializing = false;\\n        emit Initialized(version);\\n    }\\n\\n    /**\\n     * @dev Modifier to protect an initialization function so that it can only be invoked by functions with the\\n     * {initializer} and {reinitializer} modifiers, directly or indirectly.\\n     */\\n    modifier onlyInitializing() {\\n        _checkInitializing();\\n        _;\\n    }\\n\\n    /**\\n     * @dev Reverts if the contract is not in an initializing state. See {onlyInitializing}.\\n     */\\n    function _checkInitializing() internal view virtual {\\n        if (!_isInitializing()) {\\n            revert NotInitializing();\\n        }\\n    }\\n\\n    /**\\n     * @dev Locks the contract, preventing any future reinitialization. This cannot be part of an initializer call.\\n     * Calling this in the constructor of a contract will prevent that contract from being initialized or reinitialized\\n     * to any version. It is recommended to use this to lock implementation contracts that are designed to be called\\n     * through proxies.\\n     *\\n     * Emits an {Initialized} event the first time it is successfully executed.\\n     */\\n    function _disableInitializers() internal virtual {\\n        // solhint-disable-next-line var-name-mixedcase\\n        InitializableStorage storage $ = _getInitializableStorage();\\n\\n        if ($._initializing) {\\n            revert InvalidInitialization();\\n        }\\n        if ($._initialized != type(uint64).max) {\\n            $._initialized = type(uint64).max;\\n            emit Initialized(type(uint64).max);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the highest version that has been initialized. See {reinitializer}.\\n     */\\n    function _getInitializedVersion() internal view returns (uint64) {\\n        return _getInitializableStorage()._initialized;\\n    }\\n\\n    /**\\n     * @dev Returns `true` if the contract is currently initializing. See {onlyInitializing}.\\n     */\\n    function _isInitializing() internal view returns (bool) {\\n        return _getInitializableStorage()._initializing;\\n    }\\n\\n    /**\\n     * @dev Returns a pointer to the storage namespace.\\n     */\\n    // solhint-disable-next-line var-name-mixedcase\\n    function _getInitializableStorage() private pure returns (InitializableStorage storage $) {\\n        assembly {\\n            $.slot := INITIALIZABLE_STORAGE\\n        }\\n    }\\n}\\n","keccak256":"0x631188737069917d2f909d29ce62c4d48611d326686ba6683e26b72a23bfac0b","license":"MIT"},"@openzeppelin/contracts-upgradeable/token/ERC721/ERC721Upgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC721/ERC721.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC721} from \\"@openzeppelin/contracts/token/ERC721/IERC721.sol\\";\\nimport {IERC721Receiver} from \\"@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol\\";\\nimport {IERC721Metadata} from \\"@openzeppelin/contracts/token/ERC721/extensions/IERC721Metadata.sol\\";\\nimport {ContextUpgradeable} from \\"../../utils/ContextUpgradeable.sol\\";\\nimport {Strings} from \\"@openzeppelin/contracts/utils/Strings.sol\\";\\nimport {IERC165} from \\"@openzeppelin/contracts/utils/introspection/IERC165.sol\\";\\nimport {ERC165Upgradeable} from \\"../../utils/introspection/ERC165Upgradeable.sol\\";\\nimport {IERC721Errors} from \\"@openzeppelin/contracts/interfaces/draft-IERC6093.sol\\";\\nimport {Initializable} from \\"../../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Implementation of https://eips.ethereum.org/EIPS/eip-721[ERC721] Non-Fungible Token Standard, including\\n * the Metadata extension, but not including the Enumerable extension, which is available separately as\\n * {ERC721Enumerable}.\\n */\\nabstract contract ERC721Upgradeable is Initializable, ContextUpgradeable, ERC165Upgradeable, IERC721, IERC721Metadata, IERC721Errors {\\n    using Strings for uint256;\\n\\n    /// @custom:storage-location erc7201:openzeppelin.storage.ERC721\\n    struct ERC721Storage {\\n        // Token name\\n        string _name;\\n\\n        // Token symbol\\n        string _symbol;\\n\\n        mapping(uint256 tokenId => address) _owners;\\n\\n        mapping(address owner => uint256) _balances;\\n\\n        mapping(uint256 tokenId => address) _tokenApprovals;\\n\\n        mapping(address owner => mapping(address operator => bool)) _operatorApprovals;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.ERC721\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant ERC721StorageLocation = 0x80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab0079300;\\n\\n    function _getERC721Storage() private pure returns (ERC721Storage storage $) {\\n        assembly {\\n            $.slot := ERC721StorageLocation\\n        }\\n    }\\n\\n    /**\\n     * @dev Initializes the contract by setting a `name` and a `symbol` to the token collection.\\n     */\\n    function __ERC721_init(string memory name_, string memory symbol_) internal onlyInitializing {\\n        __ERC721_init_unchained(name_, symbol_);\\n    }\\n\\n    function __ERC721_init_unchained(string memory name_, string memory symbol_) internal onlyInitializing {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        $._name = name_;\\n        $._symbol = symbol_;\\n    }\\n\\n    /**\\n     * @dev See {IERC165-supportsInterface}.\\n     */\\n    function supportsInterface(bytes4 interfaceId) public view virtual override(ERC165Upgradeable, IERC165) returns (bool) {\\n        return\\n            interfaceId == type(IERC721).interfaceId ||\\n            interfaceId == type(IERC721Metadata).interfaceId ||\\n            super.supportsInterface(interfaceId);\\n    }\\n\\n    /**\\n     * @dev See {IERC721-balanceOf}.\\n     */\\n    function balanceOf(address owner) public view virtual returns (uint256) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        if (owner == address(0)) {\\n            revert ERC721InvalidOwner(address(0));\\n        }\\n        return $._balances[owner];\\n    }\\n\\n    /**\\n     * @dev See {IERC721-ownerOf}.\\n     */\\n    function ownerOf(uint256 tokenId) public view virtual returns (address) {\\n        return _requireOwned(tokenId);\\n    }\\n\\n    /**\\n     * @dev See {IERC721Metadata-name}.\\n     */\\n    function name() public view virtual returns (string memory) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        return $._name;\\n    }\\n\\n    /**\\n     * @dev See {IERC721Metadata-symbol}.\\n     */\\n    function symbol() public view virtual returns (string memory) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        return $._symbol;\\n    }\\n\\n    /**\\n     * @dev See {IERC721Metadata-tokenURI}.\\n     */\\n    function tokenURI(uint256 tokenId) public view virtual returns (string memory) {\\n        _requireOwned(tokenId);\\n\\n        string memory baseURI = _baseURI();\\n        return bytes(baseURI).length > 0 ? string.concat(baseURI, tokenId.toString()) : \\"\\";\\n    }\\n\\n    /**\\n     * @dev Base URI for computing {tokenURI}. If set, the resulting URI for each\\n     * token will be the concatenation of the `baseURI` and the `tokenId`. Empty\\n     * by default, can be overridden in child contracts.\\n     */\\n    function _baseURI() internal view virtual returns (string memory) {\\n        return \\"\\";\\n    }\\n\\n    /**\\n     * @dev See {IERC721-approve}.\\n     */\\n    function approve(address to, uint256 tokenId) public virtual {\\n        _approve(to, tokenId, _msgSender());\\n    }\\n\\n    /**\\n     * @dev See {IERC721-getApproved}.\\n     */\\n    function getApproved(uint256 tokenId) public view virtual returns (address) {\\n        _requireOwned(tokenId);\\n\\n        return _getApproved(tokenId);\\n    }\\n\\n    /**\\n     * @dev See {IERC721-setApprovalForAll}.\\n     */\\n    function setApprovalForAll(address operator, bool approved) public virtual {\\n        _setApprovalForAll(_msgSender(), operator, approved);\\n    }\\n\\n    /**\\n     * @dev See {IERC721-isApprovedForAll}.\\n     */\\n    function isApprovedForAll(address owner, address operator) public view virtual returns (bool) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        return $._operatorApprovals[owner][operator];\\n    }\\n\\n    /**\\n     * @dev See {IERC721-transferFrom}.\\n     */\\n    function transferFrom(address from, address to, uint256 tokenId) public virtual {\\n        if (to == address(0)) {\\n            revert ERC721InvalidReceiver(address(0));\\n        }\\n        // Setting an \\"auth\\" arguments enables the `_isAuthorized` check which verifies that the token exists\\n        // (from != 0). Therefore, it is not needed to verify that the return value is not 0 here.\\n        address previousOwner = _update(to, tokenId, _msgSender());\\n        if (previousOwner != from) {\\n            revert ERC721IncorrectOwner(from, tokenId, previousOwner);\\n        }\\n    }\\n\\n    /**\\n     * @dev See {IERC721-safeTransferFrom}.\\n     */\\n    function safeTransferFrom(address from, address to, uint256 tokenId) public {\\n        safeTransferFrom(from, to, tokenId, \\"\\");\\n    }\\n\\n    /**\\n     * @dev See {IERC721-safeTransferFrom}.\\n     */\\n    function safeTransferFrom(address from, address to, uint256 tokenId, bytes memory data) public virtual {\\n        transferFrom(from, to, tokenId);\\n        _checkOnERC721Received(from, to, tokenId, data);\\n    }\\n\\n    /**\\n     * @dev Returns the owner of the `tokenId`. Does NOT revert if token doesn\'t exist\\n     *\\n     * IMPORTANT: Any overrides to this function that add ownership of tokens not tracked by the\\n     * core ERC721 logic MUST be matched with the use of {_increaseBalance} to keep balances\\n     * consistent with ownership. The invariant to preserve is that for any address `a` the value returned by\\n     * `balanceOf(a)` must be equal to the number of tokens such that `_ownerOf(tokenId)` is `a`.\\n     */\\n    function _ownerOf(uint256 tokenId) internal view virtual returns (address) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        return $._owners[tokenId];\\n    }\\n\\n    /**\\n     * @dev Returns the approved address for `tokenId`. Returns 0 if `tokenId` is not minted.\\n     */\\n    function _getApproved(uint256 tokenId) internal view virtual returns (address) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        return $._tokenApprovals[tokenId];\\n    }\\n\\n    /**\\n     * @dev Returns whether `spender` is allowed to manage `owner`\'s tokens, or `tokenId` in\\n     * particular (ignoring whether it is owned by `owner`).\\n     *\\n     * WARNING: This function assumes that `owner` is the actual owner of `tokenId` and does not verify this\\n     * assumption.\\n     */\\n    function _isAuthorized(address owner, address spender, uint256 tokenId) internal view virtual returns (bool) {\\n        return\\n            spender != address(0) &&\\n            (owner == spender || isApprovedForAll(owner, spender) || _getApproved(tokenId) == spender);\\n    }\\n\\n    /**\\n     * @dev Checks if `spender` can operate on `tokenId`, assuming the provided `owner` is the actual owner.\\n     * Reverts if `spender` does not have approval from the provided `owner` for the given token or for all its assets\\n     * the `spender` for the specific `tokenId`.\\n     *\\n     * WARNING: This function assumes that `owner` is the actual owner of `tokenId` and does not verify this\\n     * assumption.\\n     */\\n    function _checkAuthorized(address owner, address spender, uint256 tokenId) internal view virtual {\\n        if (!_isAuthorized(owner, spender, tokenId)) {\\n            if (owner == address(0)) {\\n                revert ERC721NonexistentToken(tokenId);\\n            } else {\\n                revert ERC721InsufficientApproval(spender, tokenId);\\n            }\\n        }\\n    }\\n\\n    /**\\n     * @dev Unsafe write access to the balances, used by extensions that \\"mint\\" tokens using an {ownerOf} override.\\n     *\\n     * NOTE: the value is limited to type(uint128).max. This protect against _balance overflow. It is unrealistic that\\n     * a uint256 would ever overflow from increments when these increments are bounded to uint128 values.\\n     *\\n     * WARNING: Increasing an account\'s balance using this function tends to be paired with an override of the\\n     * {_ownerOf} function to resolve the ownership of the corresponding tokens so that balances and ownership\\n     * remain consistent with one another.\\n     */\\n    function _increaseBalance(address account, uint128 value) internal virtual {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        unchecked {\\n            $._balances[account] += value;\\n        }\\n    }\\n\\n    /**\\n     * @dev Transfers `tokenId` from its current owner to `to`, or alternatively mints (or burns) if the current owner\\n     * (or `to`) is the zero address. Returns the owner of the `tokenId` before the update.\\n     *\\n     * The `auth` argument is optional. If the value passed is non 0, then this function will check that\\n     * `auth` is either the owner of the token, or approved to operate on the token (by the owner).\\n     *\\n     * Emits a {Transfer} event.\\n     *\\n     * NOTE: If overriding this function in a way that tracks balances, see also {_increaseBalance}.\\n     */\\n    function _update(address to, uint256 tokenId, address auth) internal virtual returns (address) {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        address from = _ownerOf(tokenId);\\n\\n        // Perform (optional) operator check\\n        if (auth != address(0)) {\\n            _checkAuthorized(from, auth, tokenId);\\n        }\\n\\n        // Execute the update\\n        if (from != address(0)) {\\n            // Clear approval. No need to re-authorize or emit the Approval event\\n            _approve(address(0), tokenId, address(0), false);\\n\\n            unchecked {\\n                $._balances[from] -= 1;\\n            }\\n        }\\n\\n        if (to != address(0)) {\\n            unchecked {\\n                $._balances[to] += 1;\\n            }\\n        }\\n\\n        $._owners[tokenId] = to;\\n\\n        emit Transfer(from, to, tokenId);\\n\\n        return from;\\n    }\\n\\n    /**\\n     * @dev Mints `tokenId` and transfers it to `to`.\\n     *\\n     * WARNING: Usage of this method is discouraged, use {_safeMint} whenever possible\\n     *\\n     * Requirements:\\n     *\\n     * - `tokenId` must not exist.\\n     * - `to` cannot be the zero address.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function _mint(address to, uint256 tokenId) internal {\\n        if (to == address(0)) {\\n            revert ERC721InvalidReceiver(address(0));\\n        }\\n        address previousOwner = _update(to, tokenId, address(0));\\n        if (previousOwner != address(0)) {\\n            revert ERC721InvalidSender(address(0));\\n        }\\n    }\\n\\n    /**\\n     * @dev Mints `tokenId`, transfers it to `to` and checks for `to` acceptance.\\n     *\\n     * Requirements:\\n     *\\n     * - `tokenId` must not exist.\\n     * - If `to` refers to a smart contract, it must implement {IERC721Receiver-onERC721Received}, which is called upon a safe transfer.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function _safeMint(address to, uint256 tokenId) internal {\\n        _safeMint(to, tokenId, \\"\\");\\n    }\\n\\n    /**\\n     * @dev Same as {xref-ERC721-_safeMint-address-uint256-}[`_safeMint`], with an additional `data` parameter which is\\n     * forwarded in {IERC721Receiver-onERC721Received} to contract recipients.\\n     */\\n    function _safeMint(address to, uint256 tokenId, bytes memory data) internal virtual {\\n        _mint(to, tokenId);\\n        _checkOnERC721Received(address(0), to, tokenId, data);\\n    }\\n\\n    /**\\n     * @dev Destroys `tokenId`.\\n     * The approval is cleared when the token is burned.\\n     * This is an internal function that does not check if the sender is authorized to operate on the token.\\n     *\\n     * Requirements:\\n     *\\n     * - `tokenId` must exist.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function _burn(uint256 tokenId) internal {\\n        address previousOwner = _update(address(0), tokenId, address(0));\\n        if (previousOwner == address(0)) {\\n            revert ERC721NonexistentToken(tokenId);\\n        }\\n    }\\n\\n    /**\\n     * @dev Transfers `tokenId` from `from` to `to`.\\n     *  As opposed to {transferFrom}, this imposes no restrictions on msg.sender.\\n     *\\n     * Requirements:\\n     *\\n     * - `to` cannot be the zero address.\\n     * - `tokenId` token must be owned by `from`.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function _transfer(address from, address to, uint256 tokenId) internal {\\n        if (to == address(0)) {\\n            revert ERC721InvalidReceiver(address(0));\\n        }\\n        address previousOwner = _update(to, tokenId, address(0));\\n        if (previousOwner == address(0)) {\\n            revert ERC721NonexistentToken(tokenId);\\n        } else if (previousOwner != from) {\\n            revert ERC721IncorrectOwner(from, tokenId, previousOwner);\\n        }\\n    }\\n\\n    /**\\n     * @dev Safely transfers `tokenId` token from `from` to `to`, checking that contract recipients\\n     * are aware of the ERC721 standard to prevent tokens from being forever locked.\\n     *\\n     * `data` is additional data, it has no specified format and it is sent in call to `to`.\\n     *\\n     * This internal function is like {safeTransferFrom} in the sense that it invokes\\n     * {IERC721Receiver-onERC721Received} on the receiver, and can be used to e.g.\\n     * implement alternative mechanisms to perform token transfer, such as signature-based.\\n     *\\n     * Requirements:\\n     *\\n     * - `tokenId` token must exist and be owned by `from`.\\n     * - `to` cannot be the zero address.\\n     * - `from` cannot be the zero address.\\n     * - If `to` refers to a smart contract, it must implement {IERC721Receiver-onERC721Received}, which is called upon a safe transfer.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function _safeTransfer(address from, address to, uint256 tokenId) internal {\\n        _safeTransfer(from, to, tokenId, \\"\\");\\n    }\\n\\n    /**\\n     * @dev Same as {xref-ERC721-_safeTransfer-address-address-uint256-}[`_safeTransfer`], with an additional `data` parameter which is\\n     * forwarded in {IERC721Receiver-onERC721Received} to contract recipients.\\n     */\\n    function _safeTransfer(address from, address to, uint256 tokenId, bytes memory data) internal virtual {\\n        _transfer(from, to, tokenId);\\n        _checkOnERC721Received(from, to, tokenId, data);\\n    }\\n\\n    /**\\n     * @dev Approve `to` to operate on `tokenId`\\n     *\\n     * The `auth` argument is optional. If the value passed is non 0, then this function will check that `auth` is\\n     * either the owner of the token, or approved to operate on all tokens held by this owner.\\n     *\\n     * Emits an {Approval} event.\\n     *\\n     * Overrides to this logic should be done to the variant with an additional `bool emitEvent` argument.\\n     */\\n    function _approve(address to, uint256 tokenId, address auth) internal {\\n        _approve(to, tokenId, auth, true);\\n    }\\n\\n    /**\\n     * @dev Variant of `_approve` with an optional flag to enable or disable the {Approval} event. The event is not\\n     * emitted in the context of transfers.\\n     */\\n    function _approve(address to, uint256 tokenId, address auth, bool emitEvent) internal virtual {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        // Avoid reading the owner unless necessary\\n        if (emitEvent || auth != address(0)) {\\n            address owner = _requireOwned(tokenId);\\n\\n            // We do not use _isAuthorized because single-token approvals should not be able to call approve\\n            if (auth != address(0) && owner != auth && !isApprovedForAll(owner, auth)) {\\n                revert ERC721InvalidApprover(auth);\\n            }\\n\\n            if (emitEvent) {\\n                emit Approval(owner, to, tokenId);\\n            }\\n        }\\n\\n        $._tokenApprovals[tokenId] = to;\\n    }\\n\\n    /**\\n     * @dev Approve `operator` to operate on all of `owner` tokens\\n     *\\n     * Requirements:\\n     * - operator can\'t be the address zero.\\n     *\\n     * Emits an {ApprovalForAll} event.\\n     */\\n    function _setApprovalForAll(address owner, address operator, bool approved) internal virtual {\\n        ERC721Storage storage $ = _getERC721Storage();\\n        if (operator == address(0)) {\\n            revert ERC721InvalidOperator(operator);\\n        }\\n        $._operatorApprovals[owner][operator] = approved;\\n        emit ApprovalForAll(owner, operator, approved);\\n    }\\n\\n    /**\\n     * @dev Reverts if the `tokenId` doesn\'t have a current owner (it hasn\'t been minted, or it has been burned).\\n     * Returns the owner.\\n     *\\n     * Overrides to ownership logic should be done to {_ownerOf}.\\n     */\\n    function _requireOwned(uint256 tokenId) internal view returns (address) {\\n        address owner = _ownerOf(tokenId);\\n        if (owner == address(0)) {\\n            revert ERC721NonexistentToken(tokenId);\\n        }\\n        return owner;\\n    }\\n\\n    /**\\n     * @dev Private function to invoke {IERC721Receiver-onERC721Received} on a target address. This will revert if the\\n     * recipient doesn\'t accept the token transfer. The call is not executed if the target address is not a contract.\\n     *\\n     * @param from address representing the previous owner of the given token ID\\n     * @param to target address that will receive the tokens\\n     * @param tokenId uint256 ID of the token to be transferred\\n     * @param data bytes optional data to send along with the call\\n     */\\n    function _checkOnERC721Received(address from, address to, uint256 tokenId, bytes memory data) private {\\n        if (to.code.length > 0) {\\n            try IERC721Receiver(to).onERC721Received(_msgSender(), from, tokenId, data) returns (bytes4 retval) {\\n                if (retval != IERC721Receiver.onERC721Received.selector) {\\n                    revert ERC721InvalidReceiver(to);\\n                }\\n            } catch (bytes memory reason) {\\n                if (reason.length == 0) {\\n                    revert ERC721InvalidReceiver(to);\\n                } else {\\n                    /// @solidity memory-safe-assembly\\n                    assembly {\\n                        revert(add(32, reason), mload(reason))\\n                    }\\n                }\\n            }\\n        }\\n    }\\n}\\n","keccak256":"0x48efca78ce4e1a9f74d3ca8539bb53d04b116e507c10cd9e0df6105b8a6ae420","license":"MIT"},"@openzeppelin/contracts-upgradeable/token/ERC721/extensions/ERC721PausableUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC721/extensions/ERC721Pausable.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {ERC721Upgradeable} from \\"../ERC721Upgradeable.sol\\";\\nimport {PausableUpgradeable} from \\"../../../utils/PausableUpgradeable.sol\\";\\nimport {Initializable} from \\"../../../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev ERC721 token with pausable token transfers, minting and burning.\\n *\\n * Useful for scenarios such as preventing trades until the end of an evaluation\\n * period, or having an emergency switch for freezing all token transfers in the\\n * event of a large bug.\\n *\\n * IMPORTANT: This contract does not include public pause and unpause functions. In\\n * addition to inheriting this contract, you must define both functions, invoking the\\n * {Pausable-_pause} and {Pausable-_unpause} internal functions, with appropriate\\n * access control, e.g. using {AccessControl} or {Ownable}. Not doing so will\\n * make the contract pause mechanism of the contract unreachable, and thus unusable.\\n */\\nabstract contract ERC721PausableUpgradeable is Initializable, ERC721Upgradeable, PausableUpgradeable {\\n    function __ERC721Pausable_init() internal onlyInitializing {\\n        __Pausable_init_unchained();\\n    }\\n\\n    function __ERC721Pausable_init_unchained() internal onlyInitializing {\\n    }\\n    /**\\n     * @dev See {ERC721-_update}.\\n     *\\n     * Requirements:\\n     *\\n     * - the contract must not be paused.\\n     */\\n    function _update(\\n        address to,\\n        uint256 tokenId,\\n        address auth\\n    ) internal virtual override whenNotPaused returns (address) {\\n        return super._update(to, tokenId, auth);\\n    }\\n}\\n","keccak256":"0x6a7330cb4ed2bea90bed97483d55f11ccf98af6c1dd1e2b1739040b679ff9545","license":"MIT"},"@openzeppelin/contracts-upgradeable/token/ERC721/extensions/ERC721URIStorageUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC721/extensions/ERC721URIStorage.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {ERC721Upgradeable} from \\"../ERC721Upgradeable.sol\\";\\nimport {Strings} from \\"@openzeppelin/contracts/utils/Strings.sol\\";\\nimport {IERC4906} from \\"@openzeppelin/contracts/interfaces/IERC4906.sol\\";\\nimport {IERC165} from \\"@openzeppelin/contracts/utils/introspection/IERC165.sol\\";\\nimport {Initializable} from \\"../../../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev ERC721 token with storage based token URI management.\\n */\\nabstract contract ERC721URIStorageUpgradeable is Initializable, IERC4906, ERC721Upgradeable {\\n    using Strings for uint256;\\n\\n    // Interface ID as defined in ERC-4906. This does not correspond to a traditional interface ID as ERC-4906 only\\n    // defines events and does not include any external function.\\n    bytes4 private constant ERC4906_INTERFACE_ID = bytes4(0x49064906);\\n\\n    /// @custom:storage-location erc7201:openzeppelin.storage.ERC721URIStorage\\n    struct ERC721URIStorageStorage {\\n        // Optional mapping for token URIs\\n        mapping(uint256 tokenId => string) _tokenURIs;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.ERC721URIStorage\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant ERC721URIStorageStorageLocation = 0x0542a41881ee128a365a727b282c86fa859579490b9bb45aab8503648c8e7900;\\n\\n    function _getERC721URIStorageStorage() private pure returns (ERC721URIStorageStorage storage $) {\\n        assembly {\\n            $.slot := ERC721URIStorageStorageLocation\\n        }\\n    }\\n\\n    function __ERC721URIStorage_init() internal onlyInitializing {\\n    }\\n\\n    function __ERC721URIStorage_init_unchained() internal onlyInitializing {\\n    }\\n    /**\\n     * @dev See {IERC165-supportsInterface}\\n     */\\n    function supportsInterface(bytes4 interfaceId) public view virtual override(ERC721Upgradeable, IERC165) returns (bool) {\\n        return interfaceId == ERC4906_INTERFACE_ID || super.supportsInterface(interfaceId);\\n    }\\n\\n    /**\\n     * @dev See {IERC721Metadata-tokenURI}.\\n     */\\n    function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {\\n        ERC721URIStorageStorage storage $ = _getERC721URIStorageStorage();\\n        _requireOwned(tokenId);\\n\\n        string memory _tokenURI = $._tokenURIs[tokenId];\\n        string memory base = _baseURI();\\n\\n        // If there is no base URI, return the token URI.\\n        if (bytes(base).length == 0) {\\n            return _tokenURI;\\n        }\\n        // If both are set, concatenate the baseURI and tokenURI (via string.concat).\\n        if (bytes(_tokenURI).length > 0) {\\n            return string.concat(base, _tokenURI);\\n        }\\n\\n        return super.tokenURI(tokenId);\\n    }\\n\\n    /**\\n     * @dev Sets `_tokenURI` as the tokenURI of `tokenId`.\\n     *\\n     * Emits {MetadataUpdate}.\\n     */\\n    function _setTokenURI(uint256 tokenId, string memory _tokenURI) internal virtual {\\n        ERC721URIStorageStorage storage $ = _getERC721URIStorageStorage();\\n        $._tokenURIs[tokenId] = _tokenURI;\\n        emit MetadataUpdate(tokenId);\\n    }\\n}\\n","keccak256":"0x7e68925d3373bd2baa7ac36839c464b2e77b67764201c4e0196d62699ee220b8","license":"MIT"},"@openzeppelin/contracts-upgradeable/utils/ContextUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.1) (utils/Context.sol)\\n\\npragma solidity ^0.8.20;\\nimport {Initializable} from \\"../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Provides information about the current execution context, including the\\n * sender of the transaction and its data. While these are generally available\\n * via msg.sender and msg.data, they should not be accessed in such a direct\\n * manner, since when dealing with meta-transactions the account sending and\\n * paying for execution may not be the actual sender (as far as an application\\n * is concerned).\\n *\\n * This contract is only required for intermediate, library-like contracts.\\n */\\nabstract contract ContextUpgradeable is Initializable {\\n    function __Context_init() internal onlyInitializing {\\n    }\\n\\n    function __Context_init_unchained() internal onlyInitializing {\\n    }\\n    function _msgSender() internal view virtual returns (address) {\\n        return msg.sender;\\n    }\\n\\n    function _msgData() internal view virtual returns (bytes calldata) {\\n        return msg.data;\\n    }\\n\\n    function _contextSuffixLength() internal view virtual returns (uint256) {\\n        return 0;\\n    }\\n}\\n","keccak256":"0xdbef5f0c787055227243a7318ef74c8a5a1108ca3a07f2b3a00ef67769e1e397","license":"MIT"},"@openzeppelin/contracts-upgradeable/utils/PausableUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/Pausable.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {ContextUpgradeable} from \\"../utils/ContextUpgradeable.sol\\";\\nimport {Initializable} from \\"../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Contract module which allows children to implement an emergency stop\\n * mechanism that can be triggered by an authorized account.\\n *\\n * This module is used through inheritance. It will make available the\\n * modifiers `whenNotPaused` and `whenPaused`, which can be applied to\\n * the functions of your contract. Note that they will not be pausable by\\n * simply including this module, only once the modifiers are put in place.\\n */\\nabstract contract PausableUpgradeable is Initializable, ContextUpgradeable {\\n    /// @custom:storage-location erc7201:openzeppelin.storage.Pausable\\n    struct PausableStorage {\\n        bool _paused;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.Pausable\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant PausableStorageLocation = 0xcd5ed15c6e187e77e9aee88184c21f4f2182ab5827cb3b7e07fbedcd63f03300;\\n\\n    function _getPausableStorage() private pure returns (PausableStorage storage $) {\\n        assembly {\\n            $.slot := PausableStorageLocation\\n        }\\n    }\\n\\n    /**\\n     * @dev Emitted when the pause is triggered by `account`.\\n     */\\n    event Paused(address account);\\n\\n    /**\\n     * @dev Emitted when the pause is lifted by `account`.\\n     */\\n    event Unpaused(address account);\\n\\n    /**\\n     * @dev The operation failed because the contract is paused.\\n     */\\n    error EnforcedPause();\\n\\n    /**\\n     * @dev The operation failed because the contract is not paused.\\n     */\\n    error ExpectedPause();\\n\\n    /**\\n     * @dev Initializes the contract in unpaused state.\\n     */\\n    function __Pausable_init() internal onlyInitializing {\\n        __Pausable_init_unchained();\\n    }\\n\\n    function __Pausable_init_unchained() internal onlyInitializing {\\n        PausableStorage storage $ = _getPausableStorage();\\n        $._paused = false;\\n    }\\n\\n    /**\\n     * @dev Modifier to make a function callable only when the contract is not paused.\\n     *\\n     * Requirements:\\n     *\\n     * - The contract must not be paused.\\n     */\\n    modifier whenNotPaused() {\\n        _requireNotPaused();\\n        _;\\n    }\\n\\n    /**\\n     * @dev Modifier to make a function callable only when the contract is paused.\\n     *\\n     * Requirements:\\n     *\\n     * - The contract must be paused.\\n     */\\n    modifier whenPaused() {\\n        _requirePaused();\\n        _;\\n    }\\n\\n    /**\\n     * @dev Returns true if the contract is paused, and false otherwise.\\n     */\\n    function paused() public view virtual returns (bool) {\\n        PausableStorage storage $ = _getPausableStorage();\\n        return $._paused;\\n    }\\n\\n    /**\\n     * @dev Throws if the contract is paused.\\n     */\\n    function _requireNotPaused() internal view virtual {\\n        if (paused()) {\\n            revert EnforcedPause();\\n        }\\n    }\\n\\n    /**\\n     * @dev Throws if the contract is not paused.\\n     */\\n    function _requirePaused() internal view virtual {\\n        if (!paused()) {\\n            revert ExpectedPause();\\n        }\\n    }\\n\\n    /**\\n     * @dev Triggers stopped state.\\n     *\\n     * Requirements:\\n     *\\n     * - The contract must not be paused.\\n     */\\n    function _pause() internal virtual whenNotPaused {\\n        PausableStorage storage $ = _getPausableStorage();\\n        $._paused = true;\\n        emit Paused(_msgSender());\\n    }\\n\\n    /**\\n     * @dev Returns to normal state.\\n     *\\n     * Requirements:\\n     *\\n     * - The contract must be paused.\\n     */\\n    function _unpause() internal virtual whenPaused {\\n        PausableStorage storage $ = _getPausableStorage();\\n        $._paused = false;\\n        emit Unpaused(_msgSender());\\n    }\\n}\\n","keccak256":"0x92915b7f7f642c6be3f65bfd1522feb5d5b6ef25f755f4dbb51df32c868f2f97","license":"MIT"},"@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/ReentrancyGuard.sol)\\n\\npragma solidity ^0.8.20;\\nimport {Initializable} from \\"../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Contract module that helps prevent reentrant calls to a function.\\n *\\n * Inheriting from `ReentrancyGuard` will make the {nonReentrant} modifier\\n * available, which can be applied to functions to make sure there are no nested\\n * (reentrant) calls to them.\\n *\\n * Note that because there is a single `nonReentrant` guard, functions marked as\\n * `nonReentrant` may not call one another. This can be worked around by making\\n * those functions `private`, and then adding `external` `nonReentrant` entry\\n * points to them.\\n *\\n * TIP: If you would like to learn more about reentrancy and alternative ways\\n * to protect against it, check out our blog post\\n * https://blog.openzeppelin.com/reentrancy-after-istanbul/[Reentrancy After Istanbul].\\n */\\nabstract contract ReentrancyGuardUpgradeable is Initializable {\\n    // Booleans are more expensive than uint256 or any type that takes up a full\\n    // word because each write operation emits an extra SLOAD to first read the\\n    // slot\'s contents, replace the bits taken up by the boolean, and then write\\n    // back. This is the compiler\'s defense against contract upgrades and\\n    // pointer aliasing, and it cannot be disabled.\\n\\n    // The values being non-zero value makes deployment a bit more expensive,\\n    // but in exchange the refund on every call to nonReentrant will be lower in\\n    // amount. Since refunds are capped to a percentage of the total\\n    // transaction\'s gas, it is best to keep them low in cases like this one, to\\n    // increase the likelihood of the full refund coming into effect.\\n    uint256 private constant NOT_ENTERED = 1;\\n    uint256 private constant ENTERED = 2;\\n\\n    /// @custom:storage-location erc7201:openzeppelin.storage.ReentrancyGuard\\n    struct ReentrancyGuardStorage {\\n        uint256 _status;\\n    }\\n\\n    // keccak256(abi.encode(uint256(keccak256(\\"openzeppelin.storage.ReentrancyGuard\\")) - 1)) & ~bytes32(uint256(0xff))\\n    bytes32 private constant ReentrancyGuardStorageLocation = 0x9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00;\\n\\n    function _getReentrancyGuardStorage() private pure returns (ReentrancyGuardStorage storage $) {\\n        assembly {\\n            $.slot := ReentrancyGuardStorageLocation\\n        }\\n    }\\n\\n    /**\\n     * @dev Unauthorized reentrant call.\\n     */\\n    error ReentrancyGuardReentrantCall();\\n\\n    function __ReentrancyGuard_init() internal onlyInitializing {\\n        __ReentrancyGuard_init_unchained();\\n    }\\n\\n    function __ReentrancyGuard_init_unchained() internal onlyInitializing {\\n        ReentrancyGuardStorage storage $ = _getReentrancyGuardStorage();\\n        $._status = NOT_ENTERED;\\n    }\\n\\n    /**\\n     * @dev Prevents a contract from calling itself, directly or indirectly.\\n     * Calling a `nonReentrant` function from another `nonReentrant`\\n     * function is not supported. It is possible to prevent this from happening\\n     * by making the `nonReentrant` function external, and making it call a\\n     * `private` function that does the actual work.\\n     */\\n    modifier nonReentrant() {\\n        _nonReentrantBefore();\\n        _;\\n        _nonReentrantAfter();\\n    }\\n\\n    function _nonReentrantBefore() private {\\n        ReentrancyGuardStorage storage $ = _getReentrancyGuardStorage();\\n        // On the first call to nonReentrant, _status will be NOT_ENTERED\\n        if ($._status == ENTERED) {\\n            revert ReentrancyGuardReentrantCall();\\n        }\\n\\n        // Any calls to nonReentrant after this point will fail\\n        $._status = ENTERED;\\n    }\\n\\n    function _nonReentrantAfter() private {\\n        ReentrancyGuardStorage storage $ = _getReentrancyGuardStorage();\\n        // By storing the original value once again, a refund is triggered (see\\n        // https://eips.ethereum.org/EIPS/eip-2200)\\n        $._status = NOT_ENTERED;\\n    }\\n\\n    /**\\n     * @dev Returns true if the reentrancy guard is currently set to \\"entered\\", which indicates there is a\\n     * `nonReentrant` function in the call stack.\\n     */\\n    function _reentrancyGuardEntered() internal view returns (bool) {\\n        ReentrancyGuardStorage storage $ = _getReentrancyGuardStorage();\\n        return $._status == ENTERED;\\n    }\\n}\\n","keccak256":"0xb44e086e941292cdc7f440de51478493894ef0b1aeccb0c4047445919f667f74","license":"MIT"},"@openzeppelin/contracts-upgradeable/utils/introspection/ERC165Upgradeable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/introspection/ERC165.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC165} from \\"@openzeppelin/contracts/utils/introspection/IERC165.sol\\";\\nimport {Initializable} from \\"../../proxy/utils/Initializable.sol\\";\\n\\n/**\\n * @dev Implementation of the {IERC165} interface.\\n *\\n * Contracts that want to implement ERC165 should inherit from this contract and override {supportsInterface} to check\\n * for the additional interface id that will be supported. For example:\\n *\\n * ```solidity\\n * function supportsInterface(bytes4 interfaceId) public view virtual override returns (bool) {\\n *     return interfaceId == type(MyInterface).interfaceId || super.supportsInterface(interfaceId);\\n * }\\n * ```\\n */\\nabstract contract ERC165Upgradeable is Initializable, IERC165 {\\n    function __ERC165_init() internal onlyInitializing {\\n    }\\n\\n    function __ERC165_init_unchained() internal onlyInitializing {\\n    }\\n    /**\\n     * @dev See {IERC165-supportsInterface}.\\n     */\\n    function supportsInterface(bytes4 interfaceId) public view virtual returns (bool) {\\n        return interfaceId == type(IERC165).interfaceId;\\n    }\\n}\\n","keccak256":"0xdaba3f7c42c55b2896353f32bd27d4d5f8bae741b3b05d4c53f67abc4dc47ce8","license":"MIT"},"@openzeppelin/contracts/access/IAccessControl.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (access/IAccessControl.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev External interface of AccessControl declared to support ERC165 detection.\\n */\\ninterface IAccessControl {\\n    /**\\n     * @dev The `account` is missing a role.\\n     */\\n    error AccessControlUnauthorizedAccount(address account, bytes32 neededRole);\\n\\n    /**\\n     * @dev The caller of a function is not the expected one.\\n     *\\n     * NOTE: Don\'t confuse with {AccessControlUnauthorizedAccount}.\\n     */\\n    error AccessControlBadConfirmation();\\n\\n    /**\\n     * @dev Emitted when `newAdminRole` is set as ``role``\'s admin role, replacing `previousAdminRole`\\n     *\\n     * `DEFAULT_ADMIN_ROLE` is the starting admin for all roles, despite\\n     * {RoleAdminChanged} not being emitted signaling this.\\n     */\\n    event RoleAdminChanged(bytes32 indexed role, bytes32 indexed previousAdminRole, bytes32 indexed newAdminRole);\\n\\n    /**\\n     * @dev Emitted when `account` is granted `role`.\\n     *\\n     * `sender` is the account that originated the contract call, an admin role\\n     * bearer except when using {AccessControl-_setupRole}.\\n     */\\n    event RoleGranted(bytes32 indexed role, address indexed account, address indexed sender);\\n\\n    /**\\n     * @dev Emitted when `account` is revoked `role`.\\n     *\\n     * `sender` is the account that originated the contract call:\\n     *   - if using `revokeRole`, it is the admin role bearer\\n     *   - if using `renounceRole`, it is the role bearer (i.e. `account`)\\n     */\\n    event RoleRevoked(bytes32 indexed role, address indexed account, address indexed sender);\\n\\n    /**\\n     * @dev Returns `true` if `account` has been granted `role`.\\n     */\\n    function hasRole(bytes32 role, address account) external view returns (bool);\\n\\n    /**\\n     * @dev Returns the admin role that controls `role`. See {grantRole} and\\n     * {revokeRole}.\\n     *\\n     * To change a role\'s admin, use {AccessControl-_setRoleAdmin}.\\n     */\\n    function getRoleAdmin(bytes32 role) external view returns (bytes32);\\n\\n    /**\\n     * @dev Grants `role` to `account`.\\n     *\\n     * If `account` had not been already granted `role`, emits a {RoleGranted}\\n     * event.\\n     *\\n     * Requirements:\\n     *\\n     * - the caller must have ``role``\'s admin role.\\n     */\\n    function grantRole(bytes32 role, address account) external;\\n\\n    /**\\n     * @dev Revokes `role` from `account`.\\n     *\\n     * If `account` had been granted `role`, emits a {RoleRevoked} event.\\n     *\\n     * Requirements:\\n     *\\n     * - the caller must have ``role``\'s admin role.\\n     */\\n    function revokeRole(bytes32 role, address account) external;\\n\\n    /**\\n     * @dev Revokes `role` from the calling account.\\n     *\\n     * Roles are often managed via {grantRole} and {revokeRole}: this function\'s\\n     * purpose is to provide a mechanism for accounts to lose their privileges\\n     * if they are compromised (such as when a trusted device is misplaced).\\n     *\\n     * If the calling account had been granted `role`, emits a {RoleRevoked}\\n     * event.\\n     *\\n     * Requirements:\\n     *\\n     * - the caller must be `callerConfirmation`.\\n     */\\n    function renounceRole(bytes32 role, address callerConfirmation) external;\\n}\\n","keccak256":"0xb6b36edd6a2999fd243ff226d6cbf84bd71af2432bbd0dfe19392996a1d9cb41","license":"MIT"},"@openzeppelin/contracts/access/extensions/IAccessControlEnumerable.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (access/extensions/IAccessControlEnumerable.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IAccessControl} from \\"../IAccessControl.sol\\";\\n\\n/**\\n * @dev External interface of AccessControlEnumerable declared to support ERC165 detection.\\n */\\ninterface IAccessControlEnumerable is IAccessControl {\\n    /**\\n     * @dev Returns one of the accounts that have `role`. `index` must be a\\n     * value between 0 and {getRoleMemberCount}, non-inclusive.\\n     *\\n     * Role bearers are not sorted in any particular way, and their ordering may\\n     * change at any point.\\n     *\\n     * WARNING: When using {getRoleMember} and {getRoleMemberCount}, make sure\\n     * you perform all queries on the same block. See the following\\n     * https://forum.openzeppelin.com/t/iterating-over-elements-on-enumerableset-in-openzeppelin-contracts/2296[forum post]\\n     * for more information.\\n     */\\n    function getRoleMember(bytes32 role, uint256 index) external view returns (address);\\n\\n    /**\\n     * @dev Returns the number of accounts that have `role`. Can be used\\n     * together with {getRoleMember} to enumerate all bearers of a role.\\n     */\\n    function getRoleMemberCount(bytes32 role) external view returns (uint256);\\n}\\n","keccak256":"0xc1435f102633849858e75d7bed14c636f25448ceb3406d82992b0f2df52f4306","license":"MIT"},"@openzeppelin/contracts/interfaces/IERC165.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (interfaces/IERC165.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC165} from \\"../utils/introspection/IERC165.sol\\";\\n","keccak256":"0xde7e9fd9aee8d4f40772f96bb3b58836cbc6dfc0227014a061947f8821ea9724","license":"MIT"},"@openzeppelin/contracts/interfaces/IERC4906.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (interfaces/IERC4906.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC165} from \\"./IERC165.sol\\";\\nimport {IERC721} from \\"./IERC721.sol\\";\\n\\n/// @title EIP-721 Metadata Update Extension\\ninterface IERC4906 is IERC165, IERC721 {\\n    /// @dev This event emits when the metadata of a token is changed.\\n    /// So that the third-party platforms such as NFT market could\\n    /// timely update the images and related attributes of the NFT.\\n    event MetadataUpdate(uint256 _tokenId);\\n\\n    /// @dev This event emits when the metadata of a range of tokens is changed.\\n    /// So that the third-party platforms such as NFT market could\\n    /// timely update the images and related attributes of the NFTs.\\n    event BatchMetadataUpdate(uint256 _fromTokenId, uint256 _toTokenId);\\n}\\n","keccak256":"0xb31b86c03f4677dcffa4655285d62433509513be9bafa0e04984565052d34e44","license":"MIT"},"@openzeppelin/contracts/interfaces/IERC721.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (interfaces/IERC721.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC721} from \\"../token/ERC721/IERC721.sol\\";\\n","keccak256":"0xc4d7ebf63eb2f6bf3fee1b6c0ee775efa9f31b4843a5511d07eea147e212932d","license":"MIT"},"@openzeppelin/contracts/interfaces/draft-IERC6093.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (interfaces/draft-IERC6093.sol)\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Standard ERC20 Errors\\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC20 tokens.\\n */\\ninterface IERC20Errors {\\n    /**\\n     * @dev Indicates an error related to the current `balance` of a `sender`. Used in transfers.\\n     * @param sender Address whose tokens are being transferred.\\n     * @param balance Current balance for the interacting account.\\n     * @param needed Minimum amount required to perform a transfer.\\n     */\\n    error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed);\\n\\n    /**\\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\\n     * @param sender Address whose tokens are being transferred.\\n     */\\n    error ERC20InvalidSender(address sender);\\n\\n    /**\\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\\n     * @param receiver Address to which tokens are being transferred.\\n     */\\n    error ERC20InvalidReceiver(address receiver);\\n\\n    /**\\n     * @dev Indicates a failure with the `spender`\\u2019s `allowance`. Used in transfers.\\n     * @param spender Address that may be allowed to operate on tokens without being their owner.\\n     * @param allowance Amount of tokens a `spender` is allowed to operate with.\\n     * @param needed Minimum amount required to perform a transfer.\\n     */\\n    error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed);\\n\\n    /**\\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\\n     * @param approver Address initiating an approval operation.\\n     */\\n    error ERC20InvalidApprover(address approver);\\n\\n    /**\\n     * @dev Indicates a failure with the `spender` to be approved. Used in approvals.\\n     * @param spender Address that may be allowed to operate on tokens without being their owner.\\n     */\\n    error ERC20InvalidSpender(address spender);\\n}\\n\\n/**\\n * @dev Standard ERC721 Errors\\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC721 tokens.\\n */\\ninterface IERC721Errors {\\n    /**\\n     * @dev Indicates that an address can\'t be an owner. For example, `address(0)` is a forbidden owner in EIP-20.\\n     * Used in balance queries.\\n     * @param owner Address of the current owner of a token.\\n     */\\n    error ERC721InvalidOwner(address owner);\\n\\n    /**\\n     * @dev Indicates a `tokenId` whose `owner` is the zero address.\\n     * @param tokenId Identifier number of a token.\\n     */\\n    error ERC721NonexistentToken(uint256 tokenId);\\n\\n    /**\\n     * @dev Indicates an error related to the ownership over a particular token. Used in transfers.\\n     * @param sender Address whose tokens are being transferred.\\n     * @param tokenId Identifier number of a token.\\n     * @param owner Address of the current owner of a token.\\n     */\\n    error ERC721IncorrectOwner(address sender, uint256 tokenId, address owner);\\n\\n    /**\\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\\n     * @param sender Address whose tokens are being transferred.\\n     */\\n    error ERC721InvalidSender(address sender);\\n\\n    /**\\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\\n     * @param receiver Address to which tokens are being transferred.\\n     */\\n    error ERC721InvalidReceiver(address receiver);\\n\\n    /**\\n     * @dev Indicates a failure with the `operator`\\u2019s approval. Used in transfers.\\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\\n     * @param tokenId Identifier number of a token.\\n     */\\n    error ERC721InsufficientApproval(address operator, uint256 tokenId);\\n\\n    /**\\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\\n     * @param approver Address initiating an approval operation.\\n     */\\n    error ERC721InvalidApprover(address approver);\\n\\n    /**\\n     * @dev Indicates a failure with the `operator` to be approved. Used in approvals.\\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\\n     */\\n    error ERC721InvalidOperator(address operator);\\n}\\n\\n/**\\n * @dev Standard ERC1155 Errors\\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC1155 tokens.\\n */\\ninterface IERC1155Errors {\\n    /**\\n     * @dev Indicates an error related to the current `balance` of a `sender`. Used in transfers.\\n     * @param sender Address whose tokens are being transferred.\\n     * @param balance Current balance for the interacting account.\\n     * @param needed Minimum amount required to perform a transfer.\\n     * @param tokenId Identifier number of a token.\\n     */\\n    error ERC1155InsufficientBalance(address sender, uint256 balance, uint256 needed, uint256 tokenId);\\n\\n    /**\\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\\n     * @param sender Address whose tokens are being transferred.\\n     */\\n    error ERC1155InvalidSender(address sender);\\n\\n    /**\\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\\n     * @param receiver Address to which tokens are being transferred.\\n     */\\n    error ERC1155InvalidReceiver(address receiver);\\n\\n    /**\\n     * @dev Indicates a failure with the `operator`\\u2019s approval. Used in transfers.\\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\\n     * @param owner Address of the current owner of a token.\\n     */\\n    error ERC1155MissingApprovalForAll(address operator, address owner);\\n\\n    /**\\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\\n     * @param approver Address initiating an approval operation.\\n     */\\n    error ERC1155InvalidApprover(address approver);\\n\\n    /**\\n     * @dev Indicates a failure with the `operator` to be approved. Used in approvals.\\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\\n     */\\n    error ERC1155InvalidOperator(address operator);\\n\\n    /**\\n     * @dev Indicates an array length mismatch between ids and values in a safeBatchTransferFrom operation.\\n     * Used in batch transfers.\\n     * @param idsLength Length of the array of token identifiers\\n     * @param valuesLength Length of the array of token amounts\\n     */\\n    error ERC1155InvalidArrayLength(uint256 idsLength, uint256 valuesLength);\\n}\\n","keccak256":"0x60c65f701957fdd6faea1acb0bb45825791d473693ed9ecb34726fdfaa849dd7","license":"MIT"},"@openzeppelin/contracts/token/ERC721/IERC721.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC721/IERC721.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC165} from \\"../../utils/introspection/IERC165.sol\\";\\n\\n/**\\n * @dev Required interface of an ERC721 compliant contract.\\n */\\ninterface IERC721 is IERC165 {\\n    /**\\n     * @dev Emitted when `tokenId` token is transferred from `from` to `to`.\\n     */\\n    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);\\n\\n    /**\\n     * @dev Emitted when `owner` enables `approved` to manage the `tokenId` token.\\n     */\\n    event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId);\\n\\n    /**\\n     * @dev Emitted when `owner` enables or disables (`approved`) `operator` to manage all of its assets.\\n     */\\n    event ApprovalForAll(address indexed owner, address indexed operator, bool approved);\\n\\n    /**\\n     * @dev Returns the number of tokens in ``owner``\'s account.\\n     */\\n    function balanceOf(address owner) external view returns (uint256 balance);\\n\\n    /**\\n     * @dev Returns the owner of the `tokenId` token.\\n     *\\n     * Requirements:\\n     *\\n     * - `tokenId` must exist.\\n     */\\n    function ownerOf(uint256 tokenId) external view returns (address owner);\\n\\n    /**\\n     * @dev Safely transfers `tokenId` token from `from` to `to`.\\n     *\\n     * Requirements:\\n     *\\n     * - `from` cannot be the zero address.\\n     * - `to` cannot be the zero address.\\n     * - `tokenId` token must exist and be owned by `from`.\\n     * - If the caller is not `from`, it must be approved to move this token by either {approve} or {setApprovalForAll}.\\n     * - If `to` refers to a smart contract, it must implement {IERC721Receiver-onERC721Received}, which is called upon\\n     *   a safe transfer.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function safeTransferFrom(address from, address to, uint256 tokenId, bytes calldata data) external;\\n\\n    /**\\n     * @dev Safely transfers `tokenId` token from `from` to `to`, checking first that contract recipients\\n     * are aware of the ERC721 protocol to prevent tokens from being forever locked.\\n     *\\n     * Requirements:\\n     *\\n     * - `from` cannot be the zero address.\\n     * - `to` cannot be the zero address.\\n     * - `tokenId` token must exist and be owned by `from`.\\n     * - If the caller is not `from`, it must have been allowed to move this token by either {approve} or\\n     *   {setApprovalForAll}.\\n     * - If `to` refers to a smart contract, it must implement {IERC721Receiver-onERC721Received}, which is called upon\\n     *   a safe transfer.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function safeTransferFrom(address from, address to, uint256 tokenId) external;\\n\\n    /**\\n     * @dev Transfers `tokenId` token from `from` to `to`.\\n     *\\n     * WARNING: Note that the caller is responsible to confirm that the recipient is capable of receiving ERC721\\n     * or else they may be permanently lost. Usage of {safeTransferFrom} prevents loss, though the caller must\\n     * understand this adds an external call which potentially creates a reentrancy vulnerability.\\n     *\\n     * Requirements:\\n     *\\n     * - `from` cannot be the zero address.\\n     * - `to` cannot be the zero address.\\n     * - `tokenId` token must be owned by `from`.\\n     * - If the caller is not `from`, it must be approved to move this token by either {approve} or {setApprovalForAll}.\\n     *\\n     * Emits a {Transfer} event.\\n     */\\n    function transferFrom(address from, address to, uint256 tokenId) external;\\n\\n    /**\\n     * @dev Gives permission to `to` to transfer `tokenId` token to another account.\\n     * The approval is cleared when the token is transferred.\\n     *\\n     * Only a single account can be approved at a time, so approving the zero address clears previous approvals.\\n     *\\n     * Requirements:\\n     *\\n     * - The caller must own the token or be an approved operator.\\n     * - `tokenId` must exist.\\n     *\\n     * Emits an {Approval} event.\\n     */\\n    function approve(address to, uint256 tokenId) external;\\n\\n    /**\\n     * @dev Approve or remove `operator` as an operator for the caller.\\n     * Operators can call {transferFrom} or {safeTransferFrom} for any token owned by the caller.\\n     *\\n     * Requirements:\\n     *\\n     * - The `operator` cannot be the address zero.\\n     *\\n     * Emits an {ApprovalForAll} event.\\n     */\\n    function setApprovalForAll(address operator, bool approved) external;\\n\\n    /**\\n     * @dev Returns the account approved for `tokenId` token.\\n     *\\n     * Requirements:\\n     *\\n     * - `tokenId` must exist.\\n     */\\n    function getApproved(uint256 tokenId) external view returns (address operator);\\n\\n    /**\\n     * @dev Returns if the `operator` is allowed to manage all of the assets of `owner`.\\n     *\\n     * See {setApprovalForAll}\\n     */\\n    function isApprovedForAll(address owner, address operator) external view returns (bool);\\n}\\n","keccak256":"0x5ef46daa3b58ef2702279d514780316efaa952915ee1aa3396f041ee2982b0b4","license":"MIT"},"@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC721/IERC721Receiver.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @title ERC721 token receiver interface\\n * @dev Interface for any contract that wants to support safeTransfers\\n * from ERC721 asset contracts.\\n */\\ninterface IERC721Receiver {\\n    /**\\n     * @dev Whenever an {IERC721} `tokenId` token is transferred to this contract via {IERC721-safeTransferFrom}\\n     * by `operator` from `from`, this function is called.\\n     *\\n     * It must return its Solidity selector to confirm the token transfer.\\n     * If any other value is returned or the interface is not implemented by the recipient, the transfer will be\\n     * reverted.\\n     *\\n     * The selector can be obtained in Solidity with `IERC721Receiver.onERC721Received.selector`.\\n     */\\n    function onERC721Received(\\n        address operator,\\n        address from,\\n        uint256 tokenId,\\n        bytes calldata data\\n    ) external returns (bytes4);\\n}\\n","keccak256":"0x7f7a26306c79a65fb8b3b6c757cd74660c532cd8a02e165488e30027dd34ca49","license":"MIT"},"@openzeppelin/contracts/token/ERC721/extensions/IERC721Metadata.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC721/extensions/IERC721Metadata.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {IERC721} from \\"../IERC721.sol\\";\\n\\n/**\\n * @title ERC-721 Non-Fungible Token Standard, optional metadata extension\\n * @dev See https://eips.ethereum.org/EIPS/eip-721\\n */\\ninterface IERC721Metadata is IERC721 {\\n    /**\\n     * @dev Returns the token collection name.\\n     */\\n    function name() external view returns (string memory);\\n\\n    /**\\n     * @dev Returns the token collection symbol.\\n     */\\n    function symbol() external view returns (string memory);\\n\\n    /**\\n     * @dev Returns the Uniform Resource Identifier (URI) for `tokenId` token.\\n     */\\n    function tokenURI(uint256 tokenId) external view returns (string memory);\\n}\\n","keccak256":"0x37d1aaaa5a2908a09e9dcf56a26ddf762ecf295afb5964695937344fc6802ce1","license":"MIT"},"@openzeppelin/contracts/utils/Strings.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/Strings.sol)\\n\\npragma solidity ^0.8.20;\\n\\nimport {Math} from \\"./math/Math.sol\\";\\nimport {SignedMath} from \\"./math/SignedMath.sol\\";\\n\\n/**\\n * @dev String operations.\\n */\\nlibrary Strings {\\n    bytes16 private constant HEX_DIGITS = \\"0123456789abcdef\\";\\n    uint8 private constant ADDRESS_LENGTH = 20;\\n\\n    /**\\n     * @dev The `value` string doesn\'t fit in the specified `length`.\\n     */\\n    error StringsInsufficientHexLength(uint256 value, uint256 length);\\n\\n    /**\\n     * @dev Converts a `uint256` to its ASCII `string` decimal representation.\\n     */\\n    function toString(uint256 value) internal pure returns (string memory) {\\n        unchecked {\\n            uint256 length = Math.log10(value) + 1;\\n            string memory buffer = new string(length);\\n            uint256 ptr;\\n            /// @solidity memory-safe-assembly\\n            assembly {\\n                ptr := add(buffer, add(32, length))\\n            }\\n            while (true) {\\n                ptr--;\\n                /// @solidity memory-safe-assembly\\n                assembly {\\n                    mstore8(ptr, byte(mod(value, 10), HEX_DIGITS))\\n                }\\n                value /= 10;\\n                if (value == 0) break;\\n            }\\n            return buffer;\\n        }\\n    }\\n\\n    /**\\n     * @dev Converts a `int256` to its ASCII `string` decimal representation.\\n     */\\n    function toStringSigned(int256 value) internal pure returns (string memory) {\\n        return string.concat(value < 0 ? \\"-\\" : \\"\\", toString(SignedMath.abs(value)));\\n    }\\n\\n    /**\\n     * @dev Converts a `uint256` to its ASCII `string` hexadecimal representation.\\n     */\\n    function toHexString(uint256 value) internal pure returns (string memory) {\\n        unchecked {\\n            return toHexString(value, Math.log256(value) + 1);\\n        }\\n    }\\n\\n    /**\\n     * @dev Converts a `uint256` to its ASCII `string` hexadecimal representation with fixed length.\\n     */\\n    function toHexString(uint256 value, uint256 length) internal pure returns (string memory) {\\n        uint256 localValue = value;\\n        bytes memory buffer = new bytes(2 * length + 2);\\n        buffer[0] = \\"0\\";\\n        buffer[1] = \\"x\\";\\n        for (uint256 i = 2 * length + 1; i > 1; --i) {\\n            buffer[i] = HEX_DIGITS[localValue & 0xf];\\n            localValue >>= 4;\\n        }\\n        if (localValue != 0) {\\n            revert StringsInsufficientHexLength(value, length);\\n        }\\n        return string(buffer);\\n    }\\n\\n    /**\\n     * @dev Converts an `address` with fixed length of 20 bytes to its not checksummed ASCII `string` hexadecimal\\n     * representation.\\n     */\\n    function toHexString(address addr) internal pure returns (string memory) {\\n        return toHexString(uint256(uint160(addr)), ADDRESS_LENGTH);\\n    }\\n\\n    /**\\n     * @dev Returns true if the two strings are equal.\\n     */\\n    function equal(string memory a, string memory b) internal pure returns (bool) {\\n        return bytes(a).length == bytes(b).length && keccak256(bytes(a)) == keccak256(bytes(b));\\n    }\\n}\\n","keccak256":"0x55f102ea785d8399c0e58d1108e2d289506dde18abc6db1b7f68c1f9f9bc5792","license":"MIT"},"@openzeppelin/contracts/utils/introspection/IERC165.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/introspection/IERC165.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Interface of the ERC165 standard, as defined in the\\n * https://eips.ethereum.org/EIPS/eip-165[EIP].\\n *\\n * Implementers can declare support of contract interfaces, which can then be\\n * queried by others ({ERC165Checker}).\\n *\\n * For an implementation, see {ERC165}.\\n */\\ninterface IERC165 {\\n    /**\\n     * @dev Returns true if this contract implements the interface defined by\\n     * `interfaceId`. See the corresponding\\n     * https://eips.ethereum.org/EIPS/eip-165#how-interfaces-are-identified[EIP section]\\n     * to learn more about how these ids are created.\\n     *\\n     * This function call must use less than 30 000 gas.\\n     */\\n    function supportsInterface(bytes4 interfaceId) external view returns (bool);\\n}\\n","keccak256":"0x4296879f55019b23e135000eb36896057e7101fb7fb859c5ef690cf14643757b","license":"MIT"},"@openzeppelin/contracts/utils/math/Math.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/math/Math.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Standard math utilities missing in the Solidity language.\\n */\\nlibrary Math {\\n    /**\\n     * @dev Muldiv operation overflow.\\n     */\\n    error MathOverflowedMulDiv();\\n\\n    enum Rounding {\\n        Floor, // Toward negative infinity\\n        Ceil, // Toward positive infinity\\n        Trunc, // Toward zero\\n        Expand // Away from zero\\n    }\\n\\n    /**\\n     * @dev Returns the addition of two unsigned integers, with an overflow flag.\\n     */\\n    function tryAdd(uint256 a, uint256 b) internal pure returns (bool, uint256) {\\n        unchecked {\\n            uint256 c = a + b;\\n            if (c < a) return (false, 0);\\n            return (true, c);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the subtraction of two unsigned integers, with an overflow flag.\\n     */\\n    function trySub(uint256 a, uint256 b) internal pure returns (bool, uint256) {\\n        unchecked {\\n            if (b > a) return (false, 0);\\n            return (true, a - b);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the multiplication of two unsigned integers, with an overflow flag.\\n     */\\n    function tryMul(uint256 a, uint256 b) internal pure returns (bool, uint256) {\\n        unchecked {\\n            // Gas optimization: this is cheaper than requiring \'a\' not being zero, but the\\n            // benefit is lost if \'b\' is also tested.\\n            // See: https://github.com/OpenZeppelin/openzeppelin-contracts/pull/522\\n            if (a == 0) return (true, 0);\\n            uint256 c = a * b;\\n            if (c / a != b) return (false, 0);\\n            return (true, c);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the division of two unsigned integers, with a division by zero flag.\\n     */\\n    function tryDiv(uint256 a, uint256 b) internal pure returns (bool, uint256) {\\n        unchecked {\\n            if (b == 0) return (false, 0);\\n            return (true, a / b);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the remainder of dividing two unsigned integers, with a division by zero flag.\\n     */\\n    function tryMod(uint256 a, uint256 b) internal pure returns (bool, uint256) {\\n        unchecked {\\n            if (b == 0) return (false, 0);\\n            return (true, a % b);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns the largest of two numbers.\\n     */\\n    function max(uint256 a, uint256 b) internal pure returns (uint256) {\\n        return a > b ? a : b;\\n    }\\n\\n    /**\\n     * @dev Returns the smallest of two numbers.\\n     */\\n    function min(uint256 a, uint256 b) internal pure returns (uint256) {\\n        return a < b ? a : b;\\n    }\\n\\n    /**\\n     * @dev Returns the average of two numbers. The result is rounded towards\\n     * zero.\\n     */\\n    function average(uint256 a, uint256 b) internal pure returns (uint256) {\\n        // (a + b) / 2 can overflow.\\n        return (a & b) + (a ^ b) / 2;\\n    }\\n\\n    /**\\n     * @dev Returns the ceiling of the division of two numbers.\\n     *\\n     * This differs from standard division with `/` in that it rounds towards infinity instead\\n     * of rounding towards zero.\\n     */\\n    function ceilDiv(uint256 a, uint256 b) internal pure returns (uint256) {\\n        if (b == 0) {\\n            // Guarantee the same behavior as in a regular Solidity division.\\n            return a / b;\\n        }\\n\\n        // (a + b - 1) / b can overflow on addition, so we distribute.\\n        return a == 0 ? 0 : (a - 1) / b + 1;\\n    }\\n\\n    /**\\n     * @notice Calculates floor(x * y / denominator) with full precision. Throws if result overflows a uint256 or\\n     * denominator == 0.\\n     * @dev Original credit to Remco Bloemen under MIT license (https://xn--2-umb.com/21/muldiv) with further edits by\\n     * Uniswap Labs also under MIT license.\\n     */\\n    function mulDiv(uint256 x, uint256 y, uint256 denominator) internal pure returns (uint256 result) {\\n        unchecked {\\n            // 512-bit multiply [prod1 prod0] = x * y. Compute the product mod 2^256 and mod 2^256 - 1, then use\\n            // use the Chinese Remainder Theorem to reconstruct the 512 bit result. The result is stored in two 256\\n            // variables such that product = prod1 * 2^256 + prod0.\\n            uint256 prod0 = x * y; // Least significant 256 bits of the product\\n            uint256 prod1; // Most significant 256 bits of the product\\n            assembly {\\n                let mm := mulmod(x, y, not(0))\\n                prod1 := sub(sub(mm, prod0), lt(mm, prod0))\\n            }\\n\\n            // Handle non-overflow cases, 256 by 256 division.\\n            if (prod1 == 0) {\\n                // Solidity will revert if denominator == 0, unlike the div opcode on its own.\\n                // The surrounding unchecked block does not change this fact.\\n                // See https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic.\\n                return prod0 / denominator;\\n            }\\n\\n            // Make sure the result is less than 2^256. Also prevents denominator == 0.\\n            if (denominator <= prod1) {\\n                revert MathOverflowedMulDiv();\\n            }\\n\\n            ///////////////////////////////////////////////\\n            // 512 by 256 division.\\n            ///////////////////////////////////////////////\\n\\n            // Make division exact by subtracting the remainder from [prod1 prod0].\\n            uint256 remainder;\\n            assembly {\\n                // Compute remainder using mulmod.\\n                remainder := mulmod(x, y, denominator)\\n\\n                // Subtract 256 bit number from 512 bit number.\\n                prod1 := sub(prod1, gt(remainder, prod0))\\n                prod0 := sub(prod0, remainder)\\n            }\\n\\n            // Factor powers of two out of denominator and compute largest power of two divisor of denominator.\\n            // Always >= 1. See https://cs.stackexchange.com/q/138556/92363.\\n\\n            uint256 twos = denominator & (0 - denominator);\\n            assembly {\\n                // Divide denominator by twos.\\n                denominator := div(denominator, twos)\\n\\n                // Divide [prod1 prod0] by twos.\\n                prod0 := div(prod0, twos)\\n\\n                // Flip twos such that it is 2^256 / twos. If twos is zero, then it becomes one.\\n                twos := add(div(sub(0, twos), twos), 1)\\n            }\\n\\n            // Shift in bits from prod1 into prod0.\\n            prod0 |= prod1 * twos;\\n\\n            // Invert denominator mod 2^256. Now that denominator is an odd number, it has an inverse modulo 2^256 such\\n            // that denominator * inv = 1 mod 2^256. Compute the inverse by starting with a seed that is correct for\\n            // four bits. That is, denominator * inv = 1 mod 2^4.\\n            uint256 inverse = (3 * denominator) ^ 2;\\n\\n            // Use the Newton-Raphson iteration to improve the precision. Thanks to Hensel\'s lifting lemma, this also\\n            // works in modular arithmetic, doubling the correct bits in each step.\\n            inverse *= 2 - denominator * inverse; // inverse mod 2^8\\n            inverse *= 2 - denominator * inverse; // inverse mod 2^16\\n            inverse *= 2 - denominator * inverse; // inverse mod 2^32\\n            inverse *= 2 - denominator * inverse; // inverse mod 2^64\\n            inverse *= 2 - denominator * inverse; // inverse mod 2^128\\n            inverse *= 2 - denominator * inverse; // inverse mod 2^256\\n\\n            // Because the division is now exact we can divide by multiplying with the modular inverse of denominator.\\n            // This will give us the correct result modulo 2^256. Since the preconditions guarantee that the outcome is\\n            // less than 2^256, this is the final result. We don\'t need to compute the high bits of the result and prod1\\n            // is no longer required.\\n            result = prod0 * inverse;\\n            return result;\\n        }\\n    }\\n\\n    /**\\n     * @notice Calculates x * y / denominator with full precision, following the selected rounding direction.\\n     */\\n    function mulDiv(uint256 x, uint256 y, uint256 denominator, Rounding rounding) internal pure returns (uint256) {\\n        uint256 result = mulDiv(x, y, denominator);\\n        if (unsignedRoundsUp(rounding) && mulmod(x, y, denominator) > 0) {\\n            result += 1;\\n        }\\n        return result;\\n    }\\n\\n    /**\\n     * @dev Returns the square root of a number. If the number is not a perfect square, the value is rounded\\n     * towards zero.\\n     *\\n     * Inspired by Henry S. Warren, Jr.\'s \\"Hacker\'s Delight\\" (Chapter 11).\\n     */\\n    function sqrt(uint256 a) internal pure returns (uint256) {\\n        if (a == 0) {\\n            return 0;\\n        }\\n\\n        // For our first guess, we get the biggest power of 2 which is smaller than the square root of the target.\\n        //\\n        // We know that the \\"msb\\" (most significant bit) of our target number `a` is a power of 2 such that we have\\n        // `msb(a) <= a < 2*msb(a)`. This value can be written `msb(a)=2**k` with `k=log2(a)`.\\n        //\\n        // This can be rewritten `2**log2(a) <= a < 2**(log2(a) + 1)`\\n        // \\u2192 `sqrt(2**k) <= sqrt(a) < sqrt(2**(k+1))`\\n        // \\u2192 `2**(k/2) <= sqrt(a) < 2**((k+1)/2) <= 2**(k/2 + 1)`\\n        //\\n        // Consequently, `2**(log2(a) / 2)` is a good first approximation of `sqrt(a)` with at least 1 correct bit.\\n        uint256 result = 1 << (log2(a) >> 1);\\n\\n        // At this point `result` is an estimation with one bit of precision. We know the true value is a uint128,\\n        // since it is the square root of a uint256. Newton\'s method converges quadratically (precision doubles at\\n        // every iteration). We thus need at most 7 iteration to turn our partial result with one bit of precision\\n        // into the expected uint128 result.\\n        unchecked {\\n            result = (result + a / result) >> 1;\\n            result = (result + a / result) >> 1;\\n            result = (result + a / result) >> 1;\\n            result = (result + a / result) >> 1;\\n            result = (result + a / result) >> 1;\\n            result = (result + a / result) >> 1;\\n            result = (result + a / result) >> 1;\\n            return min(result, a / result);\\n        }\\n    }\\n\\n    /**\\n     * @notice Calculates sqrt(a), following the selected rounding direction.\\n     */\\n    function sqrt(uint256 a, Rounding rounding) internal pure returns (uint256) {\\n        unchecked {\\n            uint256 result = sqrt(a);\\n            return result + (unsignedRoundsUp(rounding) && result * result < a ? 1 : 0);\\n        }\\n    }\\n\\n    /**\\n     * @dev Return the log in base 2 of a positive value rounded towards zero.\\n     * Returns 0 if given 0.\\n     */\\n    function log2(uint256 value) internal pure returns (uint256) {\\n        uint256 result = 0;\\n        unchecked {\\n            if (value >> 128 > 0) {\\n                value >>= 128;\\n                result += 128;\\n            }\\n            if (value >> 64 > 0) {\\n                value >>= 64;\\n                result += 64;\\n            }\\n            if (value >> 32 > 0) {\\n                value >>= 32;\\n                result += 32;\\n            }\\n            if (value >> 16 > 0) {\\n                value >>= 16;\\n                result += 16;\\n            }\\n            if (value >> 8 > 0) {\\n                value >>= 8;\\n                result += 8;\\n            }\\n            if (value >> 4 > 0) {\\n                value >>= 4;\\n                result += 4;\\n            }\\n            if (value >> 2 > 0) {\\n                value >>= 2;\\n                result += 2;\\n            }\\n            if (value >> 1 > 0) {\\n                result += 1;\\n            }\\n        }\\n        return result;\\n    }\\n\\n    /**\\n     * @dev Return the log in base 2, following the selected rounding direction, of a positive value.\\n     * Returns 0 if given 0.\\n     */\\n    function log2(uint256 value, Rounding rounding) internal pure returns (uint256) {\\n        unchecked {\\n            uint256 result = log2(value);\\n            return result + (unsignedRoundsUp(rounding) && 1 << result < value ? 1 : 0);\\n        }\\n    }\\n\\n    /**\\n     * @dev Return the log in base 10 of a positive value rounded towards zero.\\n     * Returns 0 if given 0.\\n     */\\n    function log10(uint256 value) internal pure returns (uint256) {\\n        uint256 result = 0;\\n        unchecked {\\n            if (value >= 10 ** 64) {\\n                value /= 10 ** 64;\\n                result += 64;\\n            }\\n            if (value >= 10 ** 32) {\\n                value /= 10 ** 32;\\n                result += 32;\\n            }\\n            if (value >= 10 ** 16) {\\n                value /= 10 ** 16;\\n                result += 16;\\n            }\\n            if (value >= 10 ** 8) {\\n                value /= 10 ** 8;\\n                result += 8;\\n            }\\n            if (value >= 10 ** 4) {\\n                value /= 10 ** 4;\\n                result += 4;\\n            }\\n            if (value >= 10 ** 2) {\\n                value /= 10 ** 2;\\n                result += 2;\\n            }\\n            if (value >= 10 ** 1) {\\n                result += 1;\\n            }\\n        }\\n        return result;\\n    }\\n\\n    /**\\n     * @dev Return the log in base 10, following the selected rounding direction, of a positive value.\\n     * Returns 0 if given 0.\\n     */\\n    function log10(uint256 value, Rounding rounding) internal pure returns (uint256) {\\n        unchecked {\\n            uint256 result = log10(value);\\n            return result + (unsignedRoundsUp(rounding) && 10 ** result < value ? 1 : 0);\\n        }\\n    }\\n\\n    /**\\n     * @dev Return the log in base 256 of a positive value rounded towards zero.\\n     * Returns 0 if given 0.\\n     *\\n     * Adding one to the result gives the number of pairs of hex symbols needed to represent `value` as a hex string.\\n     */\\n    function log256(uint256 value) internal pure returns (uint256) {\\n        uint256 result = 0;\\n        unchecked {\\n            if (value >> 128 > 0) {\\n                value >>= 128;\\n                result += 16;\\n            }\\n            if (value >> 64 > 0) {\\n                value >>= 64;\\n                result += 8;\\n            }\\n            if (value >> 32 > 0) {\\n                value >>= 32;\\n                result += 4;\\n            }\\n            if (value >> 16 > 0) {\\n                value >>= 16;\\n                result += 2;\\n            }\\n            if (value >> 8 > 0) {\\n                result += 1;\\n            }\\n        }\\n        return result;\\n    }\\n\\n    /**\\n     * @dev Return the log in base 256, following the selected rounding direction, of a positive value.\\n     * Returns 0 if given 0.\\n     */\\n    function log256(uint256 value, Rounding rounding) internal pure returns (uint256) {\\n        unchecked {\\n            uint256 result = log256(value);\\n            return result + (unsignedRoundsUp(rounding) && 1 << (result << 3) < value ? 1 : 0);\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns whether a provided rounding mode is considered rounding up for unsigned integers.\\n     */\\n    function unsignedRoundsUp(Rounding rounding) internal pure returns (bool) {\\n        return uint8(rounding) % 2 == 1;\\n    }\\n}\\n","keccak256":"0x005ec64c6313f0555d59e278f9a7a5ab2db5bdc72a027f255a37c327af1ec02d","license":"MIT"},"@openzeppelin/contracts/utils/math/SignedMath.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/math/SignedMath.sol)\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Standard signed math utilities missing in the Solidity language.\\n */\\nlibrary SignedMath {\\n    /**\\n     * @dev Returns the largest of two signed numbers.\\n     */\\n    function max(int256 a, int256 b) internal pure returns (int256) {\\n        return a > b ? a : b;\\n    }\\n\\n    /**\\n     * @dev Returns the smallest of two signed numbers.\\n     */\\n    function min(int256 a, int256 b) internal pure returns (int256) {\\n        return a < b ? a : b;\\n    }\\n\\n    /**\\n     * @dev Returns the average of two signed numbers without overflow.\\n     * The result is rounded towards zero.\\n     */\\n    function average(int256 a, int256 b) internal pure returns (int256) {\\n        // Formula from the book \\"Hacker\'s Delight\\"\\n        int256 x = (a & b) + ((a ^ b) >> 1);\\n        return x + (int256(uint256(x) >> 255) & (a ^ b));\\n    }\\n\\n    /**\\n     * @dev Returns the absolute unsigned value of a signed value.\\n     */\\n    function abs(int256 n) internal pure returns (uint256) {\\n        unchecked {\\n            // must be unchecked in order to support `n = type(int256).min`\\n            return uint256(n >= 0 ? n : -n);\\n        }\\n    }\\n}\\n","keccak256":"0x5f7e4076e175393767754387c962926577f1660dd9b810187b9002407656be72","license":"MIT"},"@openzeppelin/contracts/utils/structs/EnumerableSet.sol":{"content":"// SPDX-License-Identifier: MIT\\n// OpenZeppelin Contracts (last updated v5.0.0) (utils/structs/EnumerableSet.sol)\\n// This file was procedurally generated from scripts/generate/templates/EnumerableSet.js.\\n\\npragma solidity ^0.8.20;\\n\\n/**\\n * @dev Library for managing\\n * https://en.wikipedia.org/wiki/Set_(abstract_data_type)[sets] of primitive\\n * types.\\n *\\n * Sets have the following properties:\\n *\\n * - Elements are added, removed, and checked for existence in constant time\\n * (O(1)).\\n * - Elements are enumerated in O(n). No guarantees are made on the ordering.\\n *\\n * ```solidity\\n * contract Example {\\n *     // Add the library methods\\n *     using EnumerableSet for EnumerableSet.AddressSet;\\n *\\n *     // Declare a set state variable\\n *     EnumerableSet.AddressSet private mySet;\\n * }\\n * ```\\n *\\n * As of v3.3.0, sets of type `bytes32` (`Bytes32Set`), `address` (`AddressSet`)\\n * and `uint256` (`UintSet`) are supported.\\n *\\n * [WARNING]\\n * ====\\n * Trying to delete such a structure from storage will likely result in data corruption, rendering the structure\\n * unusable.\\n * See https://github.com/ethereum/solidity/pull/11843[ethereum/solidity#11843] for more info.\\n *\\n * In order to clean an EnumerableSet, you can either remove all elements one by one or create a fresh instance using an\\n * array of EnumerableSet.\\n * ====\\n */\\nlibrary EnumerableSet {\\n    // To implement this library for multiple types with as little code\\n    // repetition as possible, we write it in terms of a generic Set type with\\n    // bytes32 values.\\n    // The Set implementation uses private functions, and user-facing\\n    // implementations (such as AddressSet) are just wrappers around the\\n    // underlying Set.\\n    // This means that we can only create new EnumerableSets for types that fit\\n    // in bytes32.\\n\\n    struct Set {\\n        // Storage of set values\\n        bytes32[] _values;\\n        // Position is the index of the value in the `values` array plus 1.\\n        // Position 0 is used to mean a value is not in the set.\\n        mapping(bytes32 value => uint256) _positions;\\n    }\\n\\n    /**\\n     * @dev Add a value to a set. O(1).\\n     *\\n     * Returns true if the value was added to the set, that is if it was not\\n     * already present.\\n     */\\n    function _add(Set storage set, bytes32 value) private returns (bool) {\\n        if (!_contains(set, value)) {\\n            set._values.push(value);\\n            // The value is stored at length-1, but we add 1 to all indexes\\n            // and use 0 as a sentinel value\\n            set._positions[value] = set._values.length;\\n            return true;\\n        } else {\\n            return false;\\n        }\\n    }\\n\\n    /**\\n     * @dev Removes a value from a set. O(1).\\n     *\\n     * Returns true if the value was removed from the set, that is if it was\\n     * present.\\n     */\\n    function _remove(Set storage set, bytes32 value) private returns (bool) {\\n        // We cache the value\'s position to prevent multiple reads from the same storage slot\\n        uint256 position = set._positions[value];\\n\\n        if (position != 0) {\\n            // Equivalent to contains(set, value)\\n            // To delete an element from the _values array in O(1), we swap the element to delete with the last one in\\n            // the array, and then remove the last element (sometimes called as \'swap and pop\').\\n            // This modifies the order of the array, as noted in {at}.\\n\\n            uint256 valueIndex = position - 1;\\n            uint256 lastIndex = set._values.length - 1;\\n\\n            if (valueIndex != lastIndex) {\\n                bytes32 lastValue = set._values[lastIndex];\\n\\n                // Move the lastValue to the index where the value to delete is\\n                set._values[valueIndex] = lastValue;\\n                // Update the tracked position of the lastValue (that was just moved)\\n                set._positions[lastValue] = position;\\n            }\\n\\n            // Delete the slot where the moved value was stored\\n            set._values.pop();\\n\\n            // Delete the tracked position for the deleted slot\\n            delete set._positions[value];\\n\\n            return true;\\n        } else {\\n            return false;\\n        }\\n    }\\n\\n    /**\\n     * @dev Returns true if the value is in the set. O(1).\\n     */\\n    function _contains(Set storage set, bytes32 value) private view returns (bool) {\\n        return set._positions[value] != 0;\\n    }\\n\\n    /**\\n     * @dev Returns the number of values on the set. O(1).\\n     */\\n    function _length(Set storage set) private view returns (uint256) {\\n        return set._values.length;\\n    }\\n\\n    /**\\n     * @dev Returns the value stored at position `index` in the set. O(1).\\n     *\\n     * Note that there are no guarantees on the ordering of values inside the\\n     * array, and it may change when more values are added or removed.\\n     *\\n     * Requirements:\\n     *\\n     * - `index` must be strictly less than {length}.\\n     */\\n    function _at(Set storage set, uint256 index) private view returns (bytes32) {\\n        return set._values[index];\\n    }\\n\\n    /**\\n     * @dev Return the entire set in an array\\n     *\\n     * WARNING: This operation will copy the entire storage to memory, which can be quite expensive. This is designed\\n     * to mostly be used by view accessors that are queried without any gas fees. Developers should keep in mind that\\n     * this function has an unbounded cost, and using it as part of a state-changing function may render the function\\n     * uncallable if the set grows to a point where copying to memory consumes too much gas to fit in a block.\\n     */\\n    function _values(Set storage set) private view returns (bytes32[] memory) {\\n        return set._values;\\n    }\\n\\n    // Bytes32Set\\n\\n    struct Bytes32Set {\\n        Set _inner;\\n    }\\n\\n    /**\\n     * @dev Add a value to a set. O(1).\\n     *\\n     * Returns true if the value was added to the set, that is if it was not\\n     * already present.\\n     */\\n    function add(Bytes32Set storage set, bytes32 value) internal returns (bool) {\\n        return _add(set._inner, value);\\n    }\\n\\n    /**\\n     * @dev Removes a value from a set. O(1).\\n     *\\n     * Returns true if the value was removed from the set, that is if it was\\n     * present.\\n     */\\n    function remove(Bytes32Set storage set, bytes32 value) internal returns (bool) {\\n        return _remove(set._inner, value);\\n    }\\n\\n    /**\\n     * @dev Returns true if the value is in the set. O(1).\\n     */\\n    function contains(Bytes32Set storage set, bytes32 value) internal view returns (bool) {\\n        return _contains(set._inner, value);\\n    }\\n\\n    /**\\n     * @dev Returns the number of values in the set. O(1).\\n     */\\n    function length(Bytes32Set storage set) internal view returns (uint256) {\\n        return _length(set._inner);\\n    }\\n\\n    /**\\n     * @dev Returns the value stored at position `index` in the set. O(1).\\n     *\\n     * Note that there are no guarantees on the ordering of values inside the\\n     * array, and it may change when more values are added or removed.\\n     *\\n     * Requirements:\\n     *\\n     * - `index` must be strictly less than {length}.\\n     */\\n    function at(Bytes32Set storage set, uint256 index) internal view returns (bytes32) {\\n        return _at(set._inner, index);\\n    }\\n\\n    /**\\n     * @dev Return the entire set in an array\\n     *\\n     * WARNING: This operation will copy the entire storage to memory, which can be quite expensive. This is designed\\n     * to mostly be used by view accessors that are queried without any gas fees. Developers should keep in mind that\\n     * this function has an unbounded cost, and using it as part of a state-changing function may render the function\\n     * uncallable if the set grows to a point where copying to memory consumes too much gas to fit in a block.\\n     */\\n    function values(Bytes32Set storage set) internal view returns (bytes32[] memory) {\\n        bytes32[] memory store = _values(set._inner);\\n        bytes32[] memory result;\\n\\n        /// @solidity memory-safe-assembly\\n        assembly {\\n            result := store\\n        }\\n\\n        return result;\\n    }\\n\\n    // AddressSet\\n\\n    struct AddressSet {\\n        Set _inner;\\n    }\\n\\n    /**\\n     * @dev Add a value to a set. O(1).\\n     *\\n     * Returns true if the value was added to the set, that is if it was not\\n     * already present.\\n     */\\n    function add(AddressSet storage set, address value) internal returns (bool) {\\n        return _add(set._inner, bytes32(uint256(uint160(value))));\\n    }\\n\\n    /**\\n     * @dev Removes a value from a set. O(1).\\n     *\\n     * Returns true if the value was removed from the set, that is if it was\\n     * present.\\n     */\\n    function remove(AddressSet storage set, address value) internal returns (bool) {\\n        return _remove(set._inner, bytes32(uint256(uint160(value))));\\n    }\\n\\n    /**\\n     * @dev Returns true if the value is in the set. O(1).\\n     */\\n    function contains(AddressSet storage set, address value) internal view returns (bool) {\\n        return _contains(set._inner, bytes32(uint256(uint160(value))));\\n    }\\n\\n    /**\\n     * @dev Returns the number of values in the set. O(1).\\n     */\\n    function length(AddressSet storage set) internal view returns (uint256) {\\n        return _length(set._inner);\\n    }\\n\\n    /**\\n     * @dev Returns the value stored at position `index` in the set. O(1).\\n     *\\n     * Note that there are no guarantees on the ordering of values inside the\\n     * array, and it may change when more values are added or removed.\\n     *\\n     * Requirements:\\n     *\\n     * - `index` must be strictly less than {length}.\\n     */\\n    function at(AddressSet storage set, uint256 index) internal view returns (address) {\\n        return address(uint160(uint256(_at(set._inner, index))));\\n    }\\n\\n    /**\\n     * @dev Return the entire set in an array\\n     *\\n     * WARNING: This operation will copy the entire storage to memory, which can be quite expensive. This is designed\\n     * to mostly be used by view accessors that are queried without any gas fees. Developers should keep in mind that\\n     * this function has an unbounded cost, and using it as part of a state-changing function may render the function\\n     * uncallable if the set grows to a point where copying to memory consumes too much gas to fit in a block.\\n     */\\n    function values(AddressSet storage set) internal view returns (address[] memory) {\\n        bytes32[] memory store = _values(set._inner);\\n        address[] memory result;\\n\\n        /// @solidity memory-safe-assembly\\n        assembly {\\n            result := store\\n        }\\n\\n        return result;\\n    }\\n\\n    // UintSet\\n\\n    struct UintSet {\\n        Set _inner;\\n    }\\n\\n    /**\\n     * @dev Add a value to a set. O(1).\\n     *\\n     * Returns true if the value was added to the set, that is if it was not\\n     * already present.\\n     */\\n    function add(UintSet storage set, uint256 value) internal returns (bool) {\\n        return _add(set._inner, bytes32(value));\\n    }\\n\\n    /**\\n     * @dev Removes a value from a set. O(1).\\n     *\\n     * Returns true if the value was removed from the set, that is if it was\\n     * present.\\n     */\\n    function remove(UintSet storage set, uint256 value) internal returns (bool) {\\n        return _remove(set._inner, bytes32(value));\\n    }\\n\\n    /**\\n     * @dev Returns true if the value is in the set. O(1).\\n     */\\n    function contains(UintSet storage set, uint256 value) internal view returns (bool) {\\n        return _contains(set._inner, bytes32(value));\\n    }\\n\\n    /**\\n     * @dev Returns the number of values in the set. O(1).\\n     */\\n    function length(UintSet storage set) internal view returns (uint256) {\\n        return _length(set._inner);\\n    }\\n\\n    /**\\n     * @dev Returns the value stored at position `index` in the set. O(1).\\n     *\\n     * Note that there are no guarantees on the ordering of values inside the\\n     * array, and it may change when more values are added or removed.\\n     *\\n     * Requirements:\\n     *\\n     * - `index` must be strictly less than {length}.\\n     */\\n    function at(UintSet storage set, uint256 index) internal view returns (uint256) {\\n        return uint256(_at(set._inner, index));\\n    }\\n\\n    /**\\n     * @dev Return the entire set in an array\\n     *\\n     * WARNING: This operation will copy the entire storage to memory, which can be quite expensive. This is designed\\n     * to mostly be used by view accessors that are queried without any gas fees. Developers should keep in mind that\\n     * this function has an unbounded cost, and using it as part of a state-changing function may render the function\\n     * uncallable if the set grows to a point where copying to memory consumes too much gas to fit in a block.\\n     */\\n    function values(UintSet storage set) internal view returns (uint256[] memory) {\\n        bytes32[] memory store = _values(set._inner);\\n        uint256[] memory result;\\n\\n        /// @solidity memory-safe-assembly\\n        assembly {\\n            result := store\\n        }\\n\\n        return result;\\n    }\\n}\\n","keccak256":"0x86c1470cbfd878491e5de030072b647352d36bd27122cffb928970b1945282aa","license":"MIT"},"contracts/OneGravity.sol":{"content":"// SPDX-License-Identifier: GPL-3.0\\npragma solidity ^0.8.20;\\n\\nimport {ERC721Upgradeable} from \\"@openzeppelin/contracts-upgradeable/token/ERC721/ERC721Upgradeable.sol\\";\\nimport {ERC721URIStorageUpgradeable} from \\"@openzeppelin/contracts-upgradeable/token/ERC721/extensions/ERC721URIStorageUpgradeable.sol\\";\\nimport {ERC721PausableUpgradeable} from \\"@openzeppelin/contracts-upgradeable/token/ERC721/extensions/ERC721PausableUpgradeable.sol\\";\\nimport {AccessControlEnumerableUpgradeable} from \\"@openzeppelin/contracts-upgradeable/access/extensions/AccessControlEnumerableUpgradeable.sol\\";\\nimport {ReentrancyGuardUpgradeable} from \\"@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol\\";\\n\\nimport \\"@openzeppelin/contracts/utils/Strings.sol\\";\\n\\nerror OneGravityPurchaseQtyExceeded(uint qty, uint maxQty);\\nerror OneGravityPurchaseInsufficientValue(uint qty, uint price, uint received);\\n\\ncontract OneGravity is\\n    AccessControlEnumerableUpgradeable,\\n    ERC721URIStorageUpgradeable,\\n    ERC721PausableUpgradeable,\\n    ReentrancyGuardUpgradeable\\n{\\n    using Strings for uint;\\n\\n    enum EventPeriod {\\n        None,\\n        GTD,\\n        FCFS,\\n        PublicSale\\n    }\\n\\n    struct Distribution {\\n        uint treasury; // number of NFTs reserved for treasury\\n        uint gtd; // number of NFTs for GTD\\n        uint fcfs; // number of NFTs for FCFS\\n    }\\n\\n    struct EventPeriods {\\n        uint gtd; // timestamp when GTD start\\n        uint fcfs; // timestamp when FCFS start\\n        uint publicSale; // timestamp when public sale start\\n    }\\n\\n    struct Config {\\n        // nft distribution\\n        Distribution distribution;\\n        // event periods\\n        EventPeriods events;\\n        // gtd\\n        uint gtdQty; // max number of NFT a single address can purchase during GTD\\n        uint gtdPrice; // GTD NFT price\\n        // fcfs\\n        uint fcfsQty; // max number of NFT a single address can purchase during FCFS\\n        uint fcfsPrice; // FCFS NFT price\\n        // public sale\\n        uint publicSalePrice; // public sale NFT Price\\n        // treasury address\\n        address treasury;\\n    }\\n\\n    /// @custom:storage-location erc7201:0g.storage.OneGravity\\n    struct OneGravityStorage {\\n        // configuration\\n        Config config;\\n        // gtd whitelist\\n        mapping(address => bool) GTDWhitelist;\\n        mapping(address => uint) GTDPurchased;\\n        // fcfs whitelist\\n        mapping(address => bool) FCFSWhitelist;\\n        mapping(address => uint) FCFSPurchased;\\n        // sales\\n        uint sold;\\n        // treasury\\n        uint treasuryClaimed;\\n        // nft descriptor\\n        string baseURI;\\n    }\\n\\n    event Purchased(EventPeriod p, address account, uint qty, uint price);\\n\\n    // keccak256(abi.encode(uint(keccak256(\\"0g.storage.OneGravity\\")) - 1)) & ~bytes32(uint(0xff))\\n    bytes32 private constant OneGravityStorageLocation =\\n        0x3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d900;\\n\\n    function _getOneGravityStorage() private pure returns (OneGravityStorage storage $) {\\n        assembly {\\n            $.slot := OneGravityStorageLocation\\n        }\\n    }\\n\\n    /*=== roles ===*/\\n\\n    bytes32 public constant PAUSER_ROLE = keccak256(\\"PAUSER_ROLE\\");\\n\\n    /*=== initialization ===*/\\n\\n    constructor() {\\n        _disableInitializers();\\n    }\\n\\n    function initialize(string memory name_, string memory symbol_, Config memory config) external initializer {\\n        __ERC721_init(name_, symbol_);\\n        _initialize(config);\\n    }\\n\\n    function _initialize(Config memory config) internal {\\n        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);\\n        _grantRole(PAUSER_ROLE, msg.sender);\\n\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        $.config = config;\\n    }\\n\\n    /*=== owner ===*/\\n\\n    function setBaseURI(string memory uri) external onlyRole(DEFAULT_ADMIN_ROLE) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        $.baseURI = uri;\\n    }\\n\\n    function setConfig(Config memory config) external onlyRole(DEFAULT_ADMIN_ROLE) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        $.config = config;\\n    }\\n\\n    function addGTDWhitelist(address[] memory accounts) external onlyRole(DEFAULT_ADMIN_ROLE) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        for (uint i = 0; i < accounts.length; ++i) {\\n            $.GTDWhitelist[accounts[i]] = true;\\n        }\\n    }\\n    \\n    function removeGTDWhitelist(address[] memory accounts) external onlyRole(DEFAULT_ADMIN_ROLE) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        for (uint i = 0; i < accounts.length; ++i) {\\n            $.GTDWhitelist[accounts[i]] = false;\\n        }\\n    }\\n\\n    function addFCFSWhitelist(address[] memory accounts) external onlyRole(DEFAULT_ADMIN_ROLE) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        for (uint i = 0; i < accounts.length; ++i) {\\n            $.FCFSWhitelist[accounts[i]] = true;\\n        }\\n    }\\n    \\n    function removeFCFSWhitelist(address[] memory accounts) external onlyRole(DEFAULT_ADMIN_ROLE) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        for (uint i = 0; i < accounts.length; ++i) {\\n            $.FCFSWhitelist[accounts[i]] = false;\\n        }\\n    }\\n\\n    /*=== pauser ===*/\\n\\n    function pause() external onlyRole(PAUSER_ROLE) {\\n        _pause();\\n    }\\n\\n    function unpause() external onlyRole(PAUSER_ROLE) {\\n        _unpause();\\n    }\\n\\n    /*=== overrides ===*/\\n\\n    function _baseURI() internal view override returns (string memory) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.baseURI;\\n    }\\n\\n    function supportsInterface(\\n        bytes4 interfaceId\\n    )\\n        public\\n        view\\n        override(AccessControlEnumerableUpgradeable, ERC721URIStorageUpgradeable, ERC721Upgradeable)\\n        returns (bool)\\n    {\\n        return super.supportsInterface(interfaceId);\\n    }\\n\\n    function tokenURI(\\n        uint tokenId\\n    ) public view override(ERC721URIStorageUpgradeable, ERC721Upgradeable) returns (string memory) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return string(abi.encodePacked($.baseURI, tokenId.toString(), \\".json\\"));\\n    }\\n\\n    function baseURI() public view returns (string memory) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.baseURI;\\n    }\\n\\n    function _update(\\n        address to,\\n        uint tokenId,\\n        address auth\\n    ) internal override(ERC721PausableUpgradeable, ERC721Upgradeable) returns (address) {\\n        return super._update(to, tokenId, auth);\\n    }\\n\\n    /*=== view ===*/\\n\\n    function totalSupply() public view returns (uint) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.sold + $.config.distribution.treasury;\\n    }\\n\\n    function getConfig() public view returns (Config memory) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.config;\\n    }\\n\\n    function isGTDWhitelisted(address account) public view returns (bool) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.GTDWhitelist[account];\\n    }\\n\\n    function isFCFSWhitelisted(address account) public view returns (bool) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.FCFSWhitelist[account];\\n    }\\n\\n    function treasuryClaimed() public view returns (uint) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        return $.treasuryClaimed;\\n    }\\n\\n    /*=== treasury ===*/\\n\\n    function claimToTreasury(uint qty) external {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        for (uint i = 0; i < qty; ++i) {\\n            uint id = $.treasuryClaimed;\\n            if (id >= $.config.distribution.treasury) {\\n                break;\\n            }\\n            _safeMint($.config.treasury, id);\\n            ++$.treasuryClaimed;\\n        }\\n        return;\\n    }\\n\\n    /*=== purchase ===*/\\n\\n    /**\\n     * @dev get the purchasable quantity and price for a given account at current time.\\n     * @param account user address\\n     * @return p current event period\\n     * @return qty purchasable quantity for given account\\n     * @return price price\\n     */\\n    function purchasable(address account) public view returns (EventPeriod p, uint qty, uint price) {\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n        uint ts = block.timestamp;\\n        qty = 0;\\n        price = 0;\\n        p = EventPeriod.None;\\n\\n        if ($.config.events.gtd > ts) {\\n            return (p, qty, price);\\n        }\\n        if ($.config.events.fcfs > ts) {\\n            // during GTD\\n            p = EventPeriod.GTD;\\n            price = $.config.gtdPrice;\\n            if (!$.GTDWhitelist[account]) {\\n                return (p, qty, price);\\n            }\\n            // qty\\n            if ($.GTDPurchased[account] < $.config.gtdQty) {\\n                qty = $.config.gtdQty - $.GTDPurchased[account];\\n            }\\n            uint remaining = $.config.distribution.gtd - $.sold;\\n            if (remaining < qty) {\\n                qty = remaining;\\n            }\\n        } else {\\n            uint remaining = $.config.distribution.gtd + $.config.distribution.fcfs - $.sold;\\n            if ($.config.events.publicSale > ts) {\\n                p = EventPeriod.FCFS;\\n                price = $.config.fcfsPrice;\\n                // during FCFS\\n                if (!$.FCFSWhitelist[account]) {\\n                    return (p, qty, price);\\n                }\\n                // qty\\n                if ($.FCFSPurchased[account] < $.config.fcfsQty) {\\n                    qty = $.config.fcfsQty - $.FCFSPurchased[account];\\n                }\\n                if (remaining < qty) {\\n                    qty = remaining;\\n                }\\n            } else {\\n                // durint public sale\\n                p = EventPeriod.PublicSale;\\n                price = $.config.publicSalePrice;\\n                qty = remaining;\\n            }\\n        }\\n    }\\n\\n    /**\\n     * @dev purchase given quantity NFTs\\n     * @param qty quantity to purchase\\n     */\\n    function purchase(uint qty) external payable nonReentrant {\\n        (EventPeriod p, uint maxQty, uint price) = purchasable(msg.sender);\\n        if (maxQty < qty) {\\n            revert OneGravityPurchaseQtyExceeded(qty, maxQty);\\n        }\\n        if (msg.value < qty * price) {\\n            revert OneGravityPurchaseInsufficientValue(qty, price, msg.value);\\n        }\\n\\n        OneGravityStorage storage $ = _getOneGravityStorage();\\n\\n        // update purchased\\n        if (p == EventPeriod.GTD) {\\n            $.GTDPurchased[msg.sender] += qty;\\n        } else if (p == EventPeriod.FCFS) {\\n            $.FCFSPurchased[msg.sender] += qty;\\n        }\\n\\n        // mint nft\\n        uint id = totalSupply();\\n        for (uint i = 0; i < qty; ++i) {\\n            _safeMint(msg.sender, id);\\n            ++id;\\n        }\\n        $.sold += qty;\\n\\n        emit Purchased(p, msg.sender, qty, price);\\n    }\\n}\\n","keccak256":"0xd9e0d1e4449a7bd48a4360a65e0b5fc1d4ae06dfaebe23d74ac3f77c3fd0ea5a","license":"GPL-3.0"}},"version":1}',
  bytecode:
    '0x60806040523480156200001157600080fd5b506200001c62000022565b620000d6565b7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00805468010000000000000000900460ff1615620000735760405163f92ee8a960e01b815260040160405180910390fd5b80546001600160401b0390811614620000d35780546001600160401b0319166001600160401b0390811782556040519081527fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d29060200160405180910390a15b50565b61317780620000e66000396000f3fe6080604052600436106102465760003560e01c80636c0360eb11610139578063b88d4fde116100b6578063d547741f1161007a578063d547741f146107bc578063d655b264146107dc578063e63ab1e91461080b578063e985e9c51461082d578063efef39a11461084d578063ff78d53b1461086057600080fd5b8063b88d4fde14610691578063c142552b146106b1578063c3f909d4146106d1578063c87b56dd1461077c578063ca15c8731461079c57600080fd5b80639010d07c116100fd5780639010d07c1461060757806391d148541461062757806395d89b4114610647578063a217fddf1461065c578063a22cb4651461067157600080fd5b80636c0360eb1461054557806370a082311461055a57806373c4f5a31461057a5780638456cb591461059a5780638651f113146105af57600080fd5b80633ce3d3a6116101c75780634e4cfaaa1161018b5780634e4cfaaa14610468578063558f15f7146104c057806355f804b3146104e05780635c975abb146105005780636352211e1461052557600080fd5b80633ce3d3a6146103bf5780633d6a5398146103df5780633f4ba83a146103ff578063416aab491461041457806342842e0e1461044857600080fd5b8063193d77511161020e578063193d77511461031f57806323b872dd1461033f578063248a9ca31461035f5780632f2ff15d1461037f57806336568abe1461039f57600080fd5b806301ffc9a71461024b57806306fdde0314610280578063081812fc146102a2578063095ea7b3146102da57806318160ddd146102fc575b600080fd5b34801561025757600080fd5b5061026b61026636600461277f565b610880565b60405190151581526020015b60405180910390f35b34801561028c57600080fd5b50610295610891565b60405161027791906127ec565b3480156102ae57600080fd5b506102c26102bd3660046127ff565b610935565b6040516001600160a01b039091168152602001610277565b3480156102e657600080fd5b506102fa6102f5366004612834565b61094a565b005b34801561030857600080fd5b50610311610959565b604051908152602001610277565b34801561032b57600080fd5b506102fa61033a3660046128cf565b61099f565b34801561034b57600080fd5b506102fa61035a36600461297c565b610a27565b34801561036b57600080fd5b5061031161037a3660046127ff565b610ab1565b34801561038b57600080fd5b506102fa61039a3660046129b8565b610ad3565b3480156103ab57600080fd5b506102fa6103ba3660046129b8565b610aef565b3480156103cb57600080fd5b506102fa6103da366004612ac8565b610b27565b3480156103eb57600080fd5b506102fa6103fa3660046128cf565b610d0f565b34801561040b57600080fd5b506102fa610d91565b34801561042057600080fd5b507f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d91154610311565b34801561045457600080fd5b506102fa61046336600461297c565b610db4565b34801561047457600080fd5b5061026b610483366004612ae5565b6001600160a01b031660009081527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90c602052604090205460ff1690565b3480156104cc57600080fd5b506102fa6104db3660046128cf565b610dcf565b3480156104ec57600080fd5b506102fa6104fb366004612b78565b610e51565b34801561050c57600080fd5b506000805160206131228339815191525460ff1661026b565b34801561053157600080fd5b506102c26105403660046127ff565b610e96565b34801561055157600080fd5b50610295610ea1565b34801561056657600080fd5b50610311610575366004612ae5565b610ee0565b34801561058657600080fd5b506102fa6105953660046127ff565b610f3c565b3480156105a657600080fd5b506102fa610fa8565b3480156105bb57600080fd5b5061026b6105ca366004612ae5565b6001600160a01b031660009081527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90e602052604090205460ff1690565b34801561061357600080fd5b506102c2610622366004612bad565b610fc8565b34801561063357600080fd5b5061026b6106423660046129b8565b610ff7565b34801561065357600080fd5b5061029561102f565b34801561066857600080fd5b50610311600081565b34801561067d57600080fd5b506102fa61068c366004612bcf565b61106e565b34801561069d57600080fd5b506102fa6106ac366004612c0b565b611079565b3480156106bd57600080fd5b506102fa6106cc366004612c87565b611090565b3480156106dd57600080fd5b506106e66111ac565b60405161027791908151805182526020808201519083015260409081015190820152610180810160208381015180516060850152908101516080840152604081015160a084015250604083015160c0830152606083015160e0830152608083015161010083015260a083015161012083015260c083015161014083015260018060a01b0360e08401511661016083015292915050565b34801561078857600080fd5b506102956107973660046127ff565b6113a8565b3480156107a857600080fd5b506103116107b73660046127ff565b61140b565b3480156107c857600080fd5b506102fa6107d73660046129b8565b611438565b3480156107e857600080fd5b506107fc6107f7366004612ae5565b611454565b60405161027793929190612d35565b34801561081757600080fd5b506103116000805160206130c283398151915281565b34801561083957600080fd5b5061026b610848366004612d54565b611646565b6102fa61085b3660046127ff565b611693565b34801561086c57600080fd5b506102fa61087b3660046128cf565b61186a565b600061088b826118ec565b92915050565b6000805160206130a283398151915280546060919081906108b190612d7e565b80601f01602080910402602001604051908101604052809291908181526020018280546108dd90612d7e565b801561092a5780601f106108ff5761010080835404028352916020019161092a565b820191906000526020600020905b81548152906001019060200180831161090d57829003601f168201915b505050505091505090565b600061094082611911565b5061088b82611949565b610955828233611983565b5050565b60008051602061310283398151915280547f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d910546000929161099991612dce565b91505090565b60006109aa81611990565b60008051602061310283398151915260005b8351811015610a2157600082600c0160008684815181106109df576109df612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff1916911515919091179055610a1a81612df7565b90506109bc565b50505050565b6001600160a01b038216610a5657604051633250574960e11b8152600060048201526024015b60405180910390fd5b6000610a6383833361199a565b9050836001600160a01b0316816001600160a01b031614610a21576040516364283d7b60e01b81526001600160a01b0380861660048301526024820184905282166044820152606401610a4d565b60009081526000805160206130e2833981519152602052604090206001015490565b610adc82610ab1565b610ae581611990565b610a2183836119a7565b6001600160a01b0381163314610b185760405163334bd91960e11b815260040160405180910390fd5b610b2282826119ec565b505050565b6000610b3281611990565b5080518051600080516020613102833981519152556020808201517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d901556040918201517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d902558083015180517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90355908101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d904558101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d905558101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9065560608101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9075560808101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9085560a08101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9095560c08101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90a5560e001517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90b80546001600160a01b0319166001600160a01b03909216919091179055565b6000610d1a81611990565b60008051602061310283398151915260005b8351811015610a2157600082600e016000868481518110610d4f57610d4f612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff1916911515919091179055610d8a81612df7565b9050610d2c565b6000805160206130c2833981519152610da981611990565b610db1611a28565b50565b610b2283838360405180602001604052806000815250611079565b6000610dda81611990565b60008051602061310283398151915260005b8351811015610a2157600182600e016000868481518110610e0f57610e0f612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff1916911515919091179055610e4a81612df7565b9050610dec565b6000610e5c81611990565b6000805160206131028339815191527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d912610a218482612e5e565b600061088b82611911565b7f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9128054606091600080516020613102833981519152916108b190612d7e565b60006000805160206130a28339815191526001600160a01b038316610f1b576040516322718ad960e21b815260006004820152602401610a4d565b6001600160a01b039092166000908152600390920160205250604090205490565b60008051602061310283398151915260005b82811015610b2257601182015482548110610f695750505050565b600b830154610f81906001600160a01b031682611a88565b8260110160008154610f9290612df7565b90915550610fa1905081612df7565b9050610f4e565b6000805160206130c2833981519152610fc081611990565b610db1611aa2565b6000828152600080516020613082833981519152602081905260408220610fef9084611aeb565b949350505050565b60009182526000805160206130e2833981519152602090815260408084206001600160a01b0393909316845291905290205460ff1690565b7f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930180546060916000805160206130a2833981519152916108b190612d7e565b610955338383611af7565b611084848484610a27565b610a2184848484611ba8565b7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a008054600160401b810460ff16159067ffffffffffffffff166000811580156110d65750825b905060008267ffffffffffffffff1660011480156110f35750303b155b905081158015611101575080155b1561111f5760405163f92ee8a960e01b815260040160405180910390fd5b845467ffffffffffffffff19166001178555831561114957845460ff60401b1916600160401b1785555b6111538888611cd1565b61115c86611ce3565b83156111a257845460ff60401b19168555604051600181527fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d29060200160405180910390a15b5050505050505050565b6111b46126d7565b5060408051610160810182526000805160206131028339815191525461010082019081527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d901546101208301527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9025461014083015281528151606080820184527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9035482527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d904546020808401919091527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90554838601528301919091527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90654928201929092527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90754918101919091527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9085460808201527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9095460a08201527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90a5460c08201527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90b546001600160a01b031660e082015290565b60606000805160206131028339815191527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9126113e384611d07565b6040516020016113f4929190612f1e565b604051602081830303815290604052915050919050565b600081815260008051602061308283398151915260208190526040822061143190611d9a565b9392505050565b61144182610ab1565b61144a81611990565b610a2183836119ec565b7f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d903546000908190819060008051602061310283398151915290429081101561149d57505061163f565b600482015481101561155b5760078201546001600160a01b0387166000908152600c840160205260409020546001965090935060ff166114de57505061163f565b60068201546001600160a01b0387166000908152600d840160205260409020541015611531576001600160a01b0386166000908152600d83016020526040902054600683015461152e9190612fb5565b93505b6010820154600183015460009161154791612fb5565b905084811015611555578094505b5061163c565b6010820154600283015460018401546000929161157791612dce565b6115819190612fb5565b600584015490915082101561162a5760098301546001600160a01b0388166000908152600e850160205260409020546002975090945060ff166115c65750505061163f565b60088301546001600160a01b0388166000908152600f850160205260409020541015611619576001600160a01b0387166000908152600f8401602052604090205460088401546116169190612fb5565b94505b84811015611625578094505b61163a565b600a830154600396509094509250835b505b50505b9193909250565b6001600160a01b0391821660009081527f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab00793056020908152604080832093909416825291909152205460ff1690565b61169b611da4565b60008060006116a933611454565b925092509250838210156116da576040516382fbe3a760e01b81526004810185905260248101839052604401610a4d565b6116e48185612fc8565b3410156117145760405163b789374760e01b81526004810185905260248101829052346044820152606401610a4d565b600080516020613102833981519152600184600381111561173757611737612cfd565b0361176857336000908152600d820160205260408120805487929061175d908490612dce565b909155506117a89050565b600284600381111561177c5761177c612cfd565b036117a857336000908152600f82016020526040812080548792906117a2908490612dce565b90915550505b60006117b2610959565b905060005b868110156117e4576117c93383611a88565b6117d282612df7565b91506117dd81612df7565b90506117b7565b50858260100160008282546117f99190612dce565b90915550506040517fd4bb22af85cda9f9439d12e3d071976ceb576c4242edc901209b2ebb5ef3f4409061183490879033908a908890612fdf565b60405180910390a15050505050610db160017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b600061187581611990565b60008051602061310283398151915260005b8351811015610a2157600182600c0160008684815181106118aa576118aa612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff19169115159190911790556118e581612df7565b9050611887565b60006001600160e01b03198216632483248360e11b148061088b575061088b82611dee565b60008061191d83611e2e565b90506001600160a01b03811661088b57604051637e27328960e01b815260048101849052602401610a4d565b60009081527f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930460205260409020546001600160a01b031690565b610b228383836001611e68565b610db18133611f7e565b6000610fef848484611fb7565b6000600080516020613082833981519152816119c38585611fcc565b90508015610fef5760008581526020839052604090206119e39085612071565b50949350505050565b600060008051602061308283398151915281611a088585612086565b90508015610fef5760008581526020839052604090206119e39085612102565b611a30612117565b600080516020613122833981519152805460ff191681557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa335b6040516001600160a01b03909116815260200160405180910390a150565b610955828260405180602001604052806000815250612149565b611aaa612160565b600080516020613122833981519152805460ff191660011781557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a25833611a6a565b60006114318383612191565b6000805160206130a28339815191526001600160a01b038316611b3857604051630b61174360e31b81526001600160a01b0384166004820152602401610a4d565b6001600160a01b038481166000818152600584016020908152604080832094881680845294825291829020805460ff191687151590811790915591519182527f17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31910160405180910390a350505050565b6001600160a01b0383163b15610a2157604051630a85bd0160e11b81526001600160a01b0384169063150b7a0290611bea903390889087908790600401613011565b6020604051808303816000875af1925050508015611c25575060408051601f3d908101601f19168201909252611c229181019061304e565b60015b611c8e573d808015611c53576040519150601f19603f3d011682016040523d82523d6000602084013e611c58565b606091505b508051600003611c8657604051633250574960e11b81526001600160a01b0385166004820152602401610a4d565b805181602001fd5b6001600160e01b03198116630a85bd0160e11b14611cca57604051633250574960e11b81526001600160a01b0385166004820152602401610a4d565b5050505050565b611cd96121bb565b6109558282612204565b611cee6000336119a7565b50610b326000805160206130c2833981519152336119a7565b60606000611d1483612235565b600101905060008167ffffffffffffffff811115611d3457611d3461285e565b6040519080825280601f01601f191660200182016040528015611d5e576020820181803683370190505b5090508181016020015b600019016f181899199a1a9b1b9c1cb0b131b232b360811b600a86061a8153600a8504945084611d6857509392505050565b600061088b825490565b7f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00805460011901611de857604051633ee5aeb560e01b815260040160405180910390fd5b60029055565b60006001600160e01b031982166380ac58cd60e01b1480611e1f57506001600160e01b03198216635b5e139f60e01b145b8061088b575061088b8261230d565b60009081527f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930260205260409020546001600160a01b031690565b6000805160206130a28339815191528180611e8b57506001600160a01b03831615155b15611f4d576000611e9b85611911565b90506001600160a01b03841615801590611ec75750836001600160a01b0316816001600160a01b031614155b8015611eda5750611ed88185611646565b155b15611f035760405163a9fbf51f60e01b81526001600160a01b0385166004820152602401610a4d565b8215611f4b5784866001600160a01b0316826001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560405160405180910390a45b505b600093845260040160205250506040902080546001600160a01b0319166001600160a01b0392909216919091179055565b611f888282610ff7565b6109555760405163e2517d3f60e01b81526001600160a01b038216600482015260248101839052604401610a4d565b6000611fc1612160565b610fef848484612332565b60006000805160206130e2833981519152611fe78484610ff7565b612067576000848152602082815260408083206001600160a01b03871684529091529020805460ff1916600117905561201d3390565b6001600160a01b0316836001600160a01b0316857f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600191505061088b565b600091505061088b565b6000611431836001600160a01b03841661243c565b60006000805160206130e28339815191526120a18484610ff7565b15612067576000848152602082815260408083206001600160a01b0387168085529252808320805460ff1916905551339287917ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9190a4600191505061088b565b6000611431836001600160a01b03841661248b565b6000805160206131228339815191525460ff1661214757604051638dfc202b60e01b815260040160405180910390fd5b565b6121538383612574565b610b226000848484611ba8565b6000805160206131228339815191525460ff16156121475760405163d93c066560e01b815260040160405180910390fd5b60008260000182815481106121a8576121a8612de1565b9060005260206000200154905092915050565b7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a0054600160401b900460ff1661214757604051631afcd79f60e31b815260040160405180910390fd5b61220c6121bb565b6000805160206130a2833981519152806122268482612e5e565b5060018101610a218382612e5e565b60008072184f03e93ff9f4daa797ed6e38ed64bf6a1f0160401b83106122745772184f03e93ff9f4daa797ed6e38ed64bf6a1f0160401b830492506040015b6d04ee2d6d415b85acef810000000083106122a0576d04ee2d6d415b85acef8100000000830492506020015b662386f26fc1000083106122be57662386f26fc10000830492506010015b6305f5e10083106122d6576305f5e100830492506008015b61271083106122ea57612710830492506004015b606483106122fc576064830492506002015b600a831061088b5760010192915050565b60006001600160e01b03198216635a05180f60e01b148061088b575061088b826125d9565b60006000805160206130a28339815191528161234d85611e2e565b90506001600160a01b038416156123695761236981858761260e565b6001600160a01b038116156123a957612386600086600080611e68565b6001600160a01b0381166000908152600383016020526040902080546000190190555b6001600160a01b038616156123da576001600160a01b03861660009081526003830160205260409020805460010190555b600085815260028301602052604080822080546001600160a01b0319166001600160a01b038a811691821790925591518893918516917fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef91a495945050505050565b60008181526001830160205260408120546124835750815460018181018455600084815260208082209093018490558454848252828601909352604090209190915561088b565b50600061088b565b600081815260018301602052604081205480156120675760006124af600183612fb5565b85549091506000906124c390600190612fb5565b90508082146125285760008660000182815481106124e3576124e3612de1565b906000526020600020015490508087600001848154811061250657612506612de1565b6000918252602080832090910192909255918252600188019052604090208390555b85548690806125395761253961306b565b60019003818190600052602060002001600090559055856001016000868152602001908152602001600020600090556001935050505061088b565b6001600160a01b03821661259e57604051633250574960e11b815260006004820152602401610a4d565b60006125ac8383600061199a565b90506001600160a01b03811615610b22576040516339e3563760e11b815260006004820152602401610a4d565b60006001600160e01b03198216637965db0b60e01b148061088b57506301ffc9a760e01b6001600160e01b031983161461088b565b612619838383612672565b610b22576001600160a01b03831661264757604051637e27328960e01b815260048101829052602401610a4d565b60405163177e802f60e01b81526001600160a01b038316600482015260248101829052604401610a4d565b60006001600160a01b03831615801590610fef5750826001600160a01b0316846001600160a01b031614806126ac57506126ac8484611646565b80610fef5750826001600160a01b03166126c583611949565b6001600160a01b031614949350505050565b60405180610100016040528061270760405180606001604052806000815260200160008152602001600081525090565b815260200161273060405180606001604052806000815260200160008152602001600081525090565b8152602001600081526020016000815260200160008152602001600081526020016000815260200160006001600160a01b031681525090565b6001600160e01b031981168114610db157600080fd5b60006020828403121561279157600080fd5b813561143181612769565b60005b838110156127b757818101518382015260200161279f565b50506000910152565b600081518084526127d881602086016020860161279c565b601f01601f19169290920160200192915050565b60208152600061143160208301846127c0565b60006020828403121561281157600080fd5b5035919050565b80356001600160a01b038116811461282f57600080fd5b919050565b6000806040838503121561284757600080fd5b61285083612818565b946020939093013593505050565b634e487b7160e01b600052604160045260246000fd5b604051610100810167ffffffffffffffff811182821017156128985761289861285e565b60405290565b604051601f8201601f1916810167ffffffffffffffff811182821017156128c7576128c761285e565b604052919050565b600060208083850312156128e257600080fd5b823567ffffffffffffffff808211156128fa57600080fd5b818501915085601f83011261290e57600080fd5b8135818111156129205761292061285e565b8060051b915061293184830161289e565b818152918301840191848101908884111561294b57600080fd5b938501935b838510156129705761296185612818565b82529385019390850190612950565b98975050505050505050565b60008060006060848603121561299157600080fd5b61299a84612818565b92506129a860208501612818565b9150604084013590509250925092565b600080604083850312156129cb57600080fd5b823591506129db60208401612818565b90509250929050565b6000606082840312156129f657600080fd5b6040516060810181811067ffffffffffffffff82111715612a1957612a1961285e565b80604052508091508235815260208301356020820152604083013560408201525092915050565b60006101808284031215612a5357600080fd5b612a5b612874565b9050612a6783836129e4565b8152612a7683606084016129e4565b602082015260c0820135604082015260e08201356060820152610100820135608082015261012082013560a082015261014082013560c0820152612abd6101608301612818565b60e082015292915050565b60006101808284031215612adb57600080fd5b6114318383612a40565b600060208284031215612af757600080fd5b61143182612818565b600067ffffffffffffffff831115612b1a57612b1a61285e565b612b2d601f8401601f191660200161289e565b9050828152838383011115612b4157600080fd5b828260208301376000602084830101529392505050565b600082601f830112612b6957600080fd5b61143183833560208501612b00565b600060208284031215612b8a57600080fd5b813567ffffffffffffffff811115612ba157600080fd5b610fef84828501612b58565b60008060408385031215612bc057600080fd5b50508035926020909101359150565b60008060408385031215612be257600080fd5b612beb83612818565b915060208301358015158114612c0057600080fd5b809150509250929050565b60008060008060808587031215612c2157600080fd5b612c2a85612818565b9350612c3860208601612818565b925060408501359150606085013567ffffffffffffffff811115612c5b57600080fd5b8501601f81018713612c6c57600080fd5b612c7b87823560208401612b00565b91505092959194509250565b60008060006101c08486031215612c9d57600080fd5b833567ffffffffffffffff80821115612cb557600080fd5b612cc187838801612b58565b94506020860135915080821115612cd757600080fd5b50612ce486828701612b58565b925050612cf48560408601612a40565b90509250925092565b634e487b7160e01b600052602160045260246000fd5b60048110612d3157634e487b7160e01b600052602160045260246000fd5b9052565b60608101612d438286612d13565b602082019390935260400152919050565b60008060408385031215612d6757600080fd5b612d7083612818565b91506129db60208401612818565b600181811c90821680612d9257607f821691505b602082108103612db257634e487b7160e01b600052602260045260246000fd5b50919050565b634e487b7160e01b600052601160045260246000fd5b8082018082111561088b5761088b612db8565b634e487b7160e01b600052603260045260246000fd5b600060018201612e0957612e09612db8565b5060010190565b601f821115610b2257600081815260208120601f850160051c81016020861015612e375750805b601f850160051c820191505b81811015612e5657828155600101612e43565b505050505050565b815167ffffffffffffffff811115612e7857612e7861285e565b612e8c81612e868454612d7e565b84612e10565b602080601f831160018114612ec15760008415612ea95750858301515b600019600386901b1c1916600185901b178555612e56565b600085815260208120601f198616915b82811015612ef057888601518255948401946001909101908401612ed1565b5085821015612f0e5787850151600019600388901b60f8161c191681555b5050505050600190811b01905550565b6000808454612f2c81612d7e565b60018281168015612f445760018114612f5957612f88565b60ff1984168752821515830287019450612f88565b8860005260208060002060005b85811015612f7f5781548a820152908401908201612f66565b50505082870194505b505050508351612f9c81836020880161279c565b64173539b7b760d91b9101908152600501949350505050565b8181038181111561088b5761088b612db8565b808202811582820484141761088b5761088b612db8565b60808101612fed8287612d13565b6001600160a01b039490941660208201526040810192909252606090910152919050565b6001600160a01b0385811682528416602082015260408101839052608060608201819052600090613044908301846127c0565b9695505050505050565b60006020828403121561306057600080fd5b815161143181612769565b634e487b7160e01b600052603160045260246000fdfec1f6fe24621ce81ec5827caf0253cadb74709b061630e6b55e8237170593200080bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930065d7a28e3265b37a6474929f336521b332c1681b933f6cb9f3376673440d862a02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b6268003245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d900cd5ed15c6e187e77e9aee88184c21f4f2182ab5827cb3b7e07fbedcd63f03300a26469706673582212201958f0094b93a0f10b9ecc0d4b5f2538c464701c337ceffd7b68d392f48e9a3e64736f6c63430008140033',
  deployedBytecode:
    '0x6080604052600436106102465760003560e01c80636c0360eb11610139578063b88d4fde116100b6578063d547741f1161007a578063d547741f146107bc578063d655b264146107dc578063e63ab1e91461080b578063e985e9c51461082d578063efef39a11461084d578063ff78d53b1461086057600080fd5b8063b88d4fde14610691578063c142552b146106b1578063c3f909d4146106d1578063c87b56dd1461077c578063ca15c8731461079c57600080fd5b80639010d07c116100fd5780639010d07c1461060757806391d148541461062757806395d89b4114610647578063a217fddf1461065c578063a22cb4651461067157600080fd5b80636c0360eb1461054557806370a082311461055a57806373c4f5a31461057a5780638456cb591461059a5780638651f113146105af57600080fd5b80633ce3d3a6116101c75780634e4cfaaa1161018b5780634e4cfaaa14610468578063558f15f7146104c057806355f804b3146104e05780635c975abb146105005780636352211e1461052557600080fd5b80633ce3d3a6146103bf5780633d6a5398146103df5780633f4ba83a146103ff578063416aab491461041457806342842e0e1461044857600080fd5b8063193d77511161020e578063193d77511461031f57806323b872dd1461033f578063248a9ca31461035f5780632f2ff15d1461037f57806336568abe1461039f57600080fd5b806301ffc9a71461024b57806306fdde0314610280578063081812fc146102a2578063095ea7b3146102da57806318160ddd146102fc575b600080fd5b34801561025757600080fd5b5061026b61026636600461277f565b610880565b60405190151581526020015b60405180910390f35b34801561028c57600080fd5b50610295610891565b60405161027791906127ec565b3480156102ae57600080fd5b506102c26102bd3660046127ff565b610935565b6040516001600160a01b039091168152602001610277565b3480156102e657600080fd5b506102fa6102f5366004612834565b61094a565b005b34801561030857600080fd5b50610311610959565b604051908152602001610277565b34801561032b57600080fd5b506102fa61033a3660046128cf565b61099f565b34801561034b57600080fd5b506102fa61035a36600461297c565b610a27565b34801561036b57600080fd5b5061031161037a3660046127ff565b610ab1565b34801561038b57600080fd5b506102fa61039a3660046129b8565b610ad3565b3480156103ab57600080fd5b506102fa6103ba3660046129b8565b610aef565b3480156103cb57600080fd5b506102fa6103da366004612ac8565b610b27565b3480156103eb57600080fd5b506102fa6103fa3660046128cf565b610d0f565b34801561040b57600080fd5b506102fa610d91565b34801561042057600080fd5b507f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d91154610311565b34801561045457600080fd5b506102fa61046336600461297c565b610db4565b34801561047457600080fd5b5061026b610483366004612ae5565b6001600160a01b031660009081527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90c602052604090205460ff1690565b3480156104cc57600080fd5b506102fa6104db3660046128cf565b610dcf565b3480156104ec57600080fd5b506102fa6104fb366004612b78565b610e51565b34801561050c57600080fd5b506000805160206131228339815191525460ff1661026b565b34801561053157600080fd5b506102c26105403660046127ff565b610e96565b34801561055157600080fd5b50610295610ea1565b34801561056657600080fd5b50610311610575366004612ae5565b610ee0565b34801561058657600080fd5b506102fa6105953660046127ff565b610f3c565b3480156105a657600080fd5b506102fa610fa8565b3480156105bb57600080fd5b5061026b6105ca366004612ae5565b6001600160a01b031660009081527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90e602052604090205460ff1690565b34801561061357600080fd5b506102c2610622366004612bad565b610fc8565b34801561063357600080fd5b5061026b6106423660046129b8565b610ff7565b34801561065357600080fd5b5061029561102f565b34801561066857600080fd5b50610311600081565b34801561067d57600080fd5b506102fa61068c366004612bcf565b61106e565b34801561069d57600080fd5b506102fa6106ac366004612c0b565b611079565b3480156106bd57600080fd5b506102fa6106cc366004612c87565b611090565b3480156106dd57600080fd5b506106e66111ac565b60405161027791908151805182526020808201519083015260409081015190820152610180810160208381015180516060850152908101516080840152604081015160a084015250604083015160c0830152606083015160e0830152608083015161010083015260a083015161012083015260c083015161014083015260018060a01b0360e08401511661016083015292915050565b34801561078857600080fd5b506102956107973660046127ff565b6113a8565b3480156107a857600080fd5b506103116107b73660046127ff565b61140b565b3480156107c857600080fd5b506102fa6107d73660046129b8565b611438565b3480156107e857600080fd5b506107fc6107f7366004612ae5565b611454565b60405161027793929190612d35565b34801561081757600080fd5b506103116000805160206130c283398151915281565b34801561083957600080fd5b5061026b610848366004612d54565b611646565b6102fa61085b3660046127ff565b611693565b34801561086c57600080fd5b506102fa61087b3660046128cf565b61186a565b600061088b826118ec565b92915050565b6000805160206130a283398151915280546060919081906108b190612d7e565b80601f01602080910402602001604051908101604052809291908181526020018280546108dd90612d7e565b801561092a5780601f106108ff5761010080835404028352916020019161092a565b820191906000526020600020905b81548152906001019060200180831161090d57829003601f168201915b505050505091505090565b600061094082611911565b5061088b82611949565b610955828233611983565b5050565b60008051602061310283398151915280547f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d910546000929161099991612dce565b91505090565b60006109aa81611990565b60008051602061310283398151915260005b8351811015610a2157600082600c0160008684815181106109df576109df612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff1916911515919091179055610a1a81612df7565b90506109bc565b50505050565b6001600160a01b038216610a5657604051633250574960e11b8152600060048201526024015b60405180910390fd5b6000610a6383833361199a565b9050836001600160a01b0316816001600160a01b031614610a21576040516364283d7b60e01b81526001600160a01b0380861660048301526024820184905282166044820152606401610a4d565b60009081526000805160206130e2833981519152602052604090206001015490565b610adc82610ab1565b610ae581611990565b610a2183836119a7565b6001600160a01b0381163314610b185760405163334bd91960e11b815260040160405180910390fd5b610b2282826119ec565b505050565b6000610b3281611990565b5080518051600080516020613102833981519152556020808201517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d901556040918201517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d902558083015180517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90355908101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d904558101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d905558101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9065560608101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9075560808101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9085560a08101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9095560c08101517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90a5560e001517f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90b80546001600160a01b0319166001600160a01b03909216919091179055565b6000610d1a81611990565b60008051602061310283398151915260005b8351811015610a2157600082600e016000868481518110610d4f57610d4f612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff1916911515919091179055610d8a81612df7565b9050610d2c565b6000805160206130c2833981519152610da981611990565b610db1611a28565b50565b610b2283838360405180602001604052806000815250611079565b6000610dda81611990565b60008051602061310283398151915260005b8351811015610a2157600182600e016000868481518110610e0f57610e0f612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff1916911515919091179055610e4a81612df7565b9050610dec565b6000610e5c81611990565b6000805160206131028339815191527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d912610a218482612e5e565b600061088b82611911565b7f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9128054606091600080516020613102833981519152916108b190612d7e565b60006000805160206130a28339815191526001600160a01b038316610f1b576040516322718ad960e21b815260006004820152602401610a4d565b6001600160a01b039092166000908152600390920160205250604090205490565b60008051602061310283398151915260005b82811015610b2257601182015482548110610f695750505050565b600b830154610f81906001600160a01b031682611a88565b8260110160008154610f9290612df7565b90915550610fa1905081612df7565b9050610f4e565b6000805160206130c2833981519152610fc081611990565b610db1611aa2565b6000828152600080516020613082833981519152602081905260408220610fef9084611aeb565b949350505050565b60009182526000805160206130e2833981519152602090815260408084206001600160a01b0393909316845291905290205460ff1690565b7f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930180546060916000805160206130a2833981519152916108b190612d7e565b610955338383611af7565b611084848484610a27565b610a2184848484611ba8565b7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a008054600160401b810460ff16159067ffffffffffffffff166000811580156110d65750825b905060008267ffffffffffffffff1660011480156110f35750303b155b905081158015611101575080155b1561111f5760405163f92ee8a960e01b815260040160405180910390fd5b845467ffffffffffffffff19166001178555831561114957845460ff60401b1916600160401b1785555b6111538888611cd1565b61115c86611ce3565b83156111a257845460ff60401b19168555604051600181527fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d29060200160405180910390a15b5050505050505050565b6111b46126d7565b5060408051610160810182526000805160206131028339815191525461010082019081527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d901546101208301527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9025461014083015281528151606080820184527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9035482527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d904546020808401919091527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90554838601528301919091527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90654928201929092527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90754918101919091527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9085460808201527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9095460a08201527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90a5460c08201527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d90b546001600160a01b031660e082015290565b60606000805160206131028339815191527f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d9126113e384611d07565b6040516020016113f4929190612f1e565b604051602081830303815290604052915050919050565b600081815260008051602061308283398151915260208190526040822061143190611d9a565b9392505050565b61144182610ab1565b61144a81611990565b610a2183836119ec565b7f3245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d903546000908190819060008051602061310283398151915290429081101561149d57505061163f565b600482015481101561155b5760078201546001600160a01b0387166000908152600c840160205260409020546001965090935060ff166114de57505061163f565b60068201546001600160a01b0387166000908152600d840160205260409020541015611531576001600160a01b0386166000908152600d83016020526040902054600683015461152e9190612fb5565b93505b6010820154600183015460009161154791612fb5565b905084811015611555578094505b5061163c565b6010820154600283015460018401546000929161157791612dce565b6115819190612fb5565b600584015490915082101561162a5760098301546001600160a01b0388166000908152600e850160205260409020546002975090945060ff166115c65750505061163f565b60088301546001600160a01b0388166000908152600f850160205260409020541015611619576001600160a01b0387166000908152600f8401602052604090205460088401546116169190612fb5565b94505b84811015611625578094505b61163a565b600a830154600396509094509250835b505b50505b9193909250565b6001600160a01b0391821660009081527f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab00793056020908152604080832093909416825291909152205460ff1690565b61169b611da4565b60008060006116a933611454565b925092509250838210156116da576040516382fbe3a760e01b81526004810185905260248101839052604401610a4d565b6116e48185612fc8565b3410156117145760405163b789374760e01b81526004810185905260248101829052346044820152606401610a4d565b600080516020613102833981519152600184600381111561173757611737612cfd565b0361176857336000908152600d820160205260408120805487929061175d908490612dce565b909155506117a89050565b600284600381111561177c5761177c612cfd565b036117a857336000908152600f82016020526040812080548792906117a2908490612dce565b90915550505b60006117b2610959565b905060005b868110156117e4576117c93383611a88565b6117d282612df7565b91506117dd81612df7565b90506117b7565b50858260100160008282546117f99190612dce565b90915550506040517fd4bb22af85cda9f9439d12e3d071976ceb576c4242edc901209b2ebb5ef3f4409061183490879033908a908890612fdf565b60405180910390a15050505050610db160017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b600061187581611990565b60008051602061310283398151915260005b8351811015610a2157600182600c0160008684815181106118aa576118aa612de1565b6020908102919091018101516001600160a01b03168252810191909152604001600020805460ff19169115159190911790556118e581612df7565b9050611887565b60006001600160e01b03198216632483248360e11b148061088b575061088b82611dee565b60008061191d83611e2e565b90506001600160a01b03811661088b57604051637e27328960e01b815260048101849052602401610a4d565b60009081527f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930460205260409020546001600160a01b031690565b610b228383836001611e68565b610db18133611f7e565b6000610fef848484611fb7565b6000600080516020613082833981519152816119c38585611fcc565b90508015610fef5760008581526020839052604090206119e39085612071565b50949350505050565b600060008051602061308283398151915281611a088585612086565b90508015610fef5760008581526020839052604090206119e39085612102565b611a30612117565b600080516020613122833981519152805460ff191681557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa335b6040516001600160a01b03909116815260200160405180910390a150565b610955828260405180602001604052806000815250612149565b611aaa612160565b600080516020613122833981519152805460ff191660011781557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a25833611a6a565b60006114318383612191565b6000805160206130a28339815191526001600160a01b038316611b3857604051630b61174360e31b81526001600160a01b0384166004820152602401610a4d565b6001600160a01b038481166000818152600584016020908152604080832094881680845294825291829020805460ff191687151590811790915591519182527f17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31910160405180910390a350505050565b6001600160a01b0383163b15610a2157604051630a85bd0160e11b81526001600160a01b0384169063150b7a0290611bea903390889087908790600401613011565b6020604051808303816000875af1925050508015611c25575060408051601f3d908101601f19168201909252611c229181019061304e565b60015b611c8e573d808015611c53576040519150601f19603f3d011682016040523d82523d6000602084013e611c58565b606091505b508051600003611c8657604051633250574960e11b81526001600160a01b0385166004820152602401610a4d565b805181602001fd5b6001600160e01b03198116630a85bd0160e11b14611cca57604051633250574960e11b81526001600160a01b0385166004820152602401610a4d565b5050505050565b611cd96121bb565b6109558282612204565b611cee6000336119a7565b50610b326000805160206130c2833981519152336119a7565b60606000611d1483612235565b600101905060008167ffffffffffffffff811115611d3457611d3461285e565b6040519080825280601f01601f191660200182016040528015611d5e576020820181803683370190505b5090508181016020015b600019016f181899199a1a9b1b9c1cb0b131b232b360811b600a86061a8153600a8504945084611d6857509392505050565b600061088b825490565b7f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00805460011901611de857604051633ee5aeb560e01b815260040160405180910390fd5b60029055565b60006001600160e01b031982166380ac58cd60e01b1480611e1f57506001600160e01b03198216635b5e139f60e01b145b8061088b575061088b8261230d565b60009081527f80bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930260205260409020546001600160a01b031690565b6000805160206130a28339815191528180611e8b57506001600160a01b03831615155b15611f4d576000611e9b85611911565b90506001600160a01b03841615801590611ec75750836001600160a01b0316816001600160a01b031614155b8015611eda5750611ed88185611646565b155b15611f035760405163a9fbf51f60e01b81526001600160a01b0385166004820152602401610a4d565b8215611f4b5784866001600160a01b0316826001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560405160405180910390a45b505b600093845260040160205250506040902080546001600160a01b0319166001600160a01b0392909216919091179055565b611f888282610ff7565b6109555760405163e2517d3f60e01b81526001600160a01b038216600482015260248101839052604401610a4d565b6000611fc1612160565b610fef848484612332565b60006000805160206130e2833981519152611fe78484610ff7565b612067576000848152602082815260408083206001600160a01b03871684529091529020805460ff1916600117905561201d3390565b6001600160a01b0316836001600160a01b0316857f2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d60405160405180910390a4600191505061088b565b600091505061088b565b6000611431836001600160a01b03841661243c565b60006000805160206130e28339815191526120a18484610ff7565b15612067576000848152602082815260408083206001600160a01b0387168085529252808320805460ff1916905551339287917ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9190a4600191505061088b565b6000611431836001600160a01b03841661248b565b6000805160206131228339815191525460ff1661214757604051638dfc202b60e01b815260040160405180910390fd5b565b6121538383612574565b610b226000848484611ba8565b6000805160206131228339815191525460ff16156121475760405163d93c066560e01b815260040160405180910390fd5b60008260000182815481106121a8576121a8612de1565b9060005260206000200154905092915050565b7ff0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a0054600160401b900460ff1661214757604051631afcd79f60e31b815260040160405180910390fd5b61220c6121bb565b6000805160206130a2833981519152806122268482612e5e565b5060018101610a218382612e5e565b60008072184f03e93ff9f4daa797ed6e38ed64bf6a1f0160401b83106122745772184f03e93ff9f4daa797ed6e38ed64bf6a1f0160401b830492506040015b6d04ee2d6d415b85acef810000000083106122a0576d04ee2d6d415b85acef8100000000830492506020015b662386f26fc1000083106122be57662386f26fc10000830492506010015b6305f5e10083106122d6576305f5e100830492506008015b61271083106122ea57612710830492506004015b606483106122fc576064830492506002015b600a831061088b5760010192915050565b60006001600160e01b03198216635a05180f60e01b148061088b575061088b826125d9565b60006000805160206130a28339815191528161234d85611e2e565b90506001600160a01b038416156123695761236981858761260e565b6001600160a01b038116156123a957612386600086600080611e68565b6001600160a01b0381166000908152600383016020526040902080546000190190555b6001600160a01b038616156123da576001600160a01b03861660009081526003830160205260409020805460010190555b600085815260028301602052604080822080546001600160a01b0319166001600160a01b038a811691821790925591518893918516917fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef91a495945050505050565b60008181526001830160205260408120546124835750815460018181018455600084815260208082209093018490558454848252828601909352604090209190915561088b565b50600061088b565b600081815260018301602052604081205480156120675760006124af600183612fb5565b85549091506000906124c390600190612fb5565b90508082146125285760008660000182815481106124e3576124e3612de1565b906000526020600020015490508087600001848154811061250657612506612de1565b6000918252602080832090910192909255918252600188019052604090208390555b85548690806125395761253961306b565b60019003818190600052602060002001600090559055856001016000868152602001908152602001600020600090556001935050505061088b565b6001600160a01b03821661259e57604051633250574960e11b815260006004820152602401610a4d565b60006125ac8383600061199a565b90506001600160a01b03811615610b22576040516339e3563760e11b815260006004820152602401610a4d565b60006001600160e01b03198216637965db0b60e01b148061088b57506301ffc9a760e01b6001600160e01b031983161461088b565b612619838383612672565b610b22576001600160a01b03831661264757604051637e27328960e01b815260048101829052602401610a4d565b60405163177e802f60e01b81526001600160a01b038316600482015260248101829052604401610a4d565b60006001600160a01b03831615801590610fef5750826001600160a01b0316846001600160a01b031614806126ac57506126ac8484611646565b80610fef5750826001600160a01b03166126c583611949565b6001600160a01b031614949350505050565b60405180610100016040528061270760405180606001604052806000815260200160008152602001600081525090565b815260200161273060405180606001604052806000815260200160008152602001600081525090565b8152602001600081526020016000815260200160008152602001600081526020016000815260200160006001600160a01b031681525090565b6001600160e01b031981168114610db157600080fd5b60006020828403121561279157600080fd5b813561143181612769565b60005b838110156127b757818101518382015260200161279f565b50506000910152565b600081518084526127d881602086016020860161279c565b601f01601f19169290920160200192915050565b60208152600061143160208301846127c0565b60006020828403121561281157600080fd5b5035919050565b80356001600160a01b038116811461282f57600080fd5b919050565b6000806040838503121561284757600080fd5b61285083612818565b946020939093013593505050565b634e487b7160e01b600052604160045260246000fd5b604051610100810167ffffffffffffffff811182821017156128985761289861285e565b60405290565b604051601f8201601f1916810167ffffffffffffffff811182821017156128c7576128c761285e565b604052919050565b600060208083850312156128e257600080fd5b823567ffffffffffffffff808211156128fa57600080fd5b818501915085601f83011261290e57600080fd5b8135818111156129205761292061285e565b8060051b915061293184830161289e565b818152918301840191848101908884111561294b57600080fd5b938501935b838510156129705761296185612818565b82529385019390850190612950565b98975050505050505050565b60008060006060848603121561299157600080fd5b61299a84612818565b92506129a860208501612818565b9150604084013590509250925092565b600080604083850312156129cb57600080fd5b823591506129db60208401612818565b90509250929050565b6000606082840312156129f657600080fd5b6040516060810181811067ffffffffffffffff82111715612a1957612a1961285e565b80604052508091508235815260208301356020820152604083013560408201525092915050565b60006101808284031215612a5357600080fd5b612a5b612874565b9050612a6783836129e4565b8152612a7683606084016129e4565b602082015260c0820135604082015260e08201356060820152610100820135608082015261012082013560a082015261014082013560c0820152612abd6101608301612818565b60e082015292915050565b60006101808284031215612adb57600080fd5b6114318383612a40565b600060208284031215612af757600080fd5b61143182612818565b600067ffffffffffffffff831115612b1a57612b1a61285e565b612b2d601f8401601f191660200161289e565b9050828152838383011115612b4157600080fd5b828260208301376000602084830101529392505050565b600082601f830112612b6957600080fd5b61143183833560208501612b00565b600060208284031215612b8a57600080fd5b813567ffffffffffffffff811115612ba157600080fd5b610fef84828501612b58565b60008060408385031215612bc057600080fd5b50508035926020909101359150565b60008060408385031215612be257600080fd5b612beb83612818565b915060208301358015158114612c0057600080fd5b809150509250929050565b60008060008060808587031215612c2157600080fd5b612c2a85612818565b9350612c3860208601612818565b925060408501359150606085013567ffffffffffffffff811115612c5b57600080fd5b8501601f81018713612c6c57600080fd5b612c7b87823560208401612b00565b91505092959194509250565b60008060006101c08486031215612c9d57600080fd5b833567ffffffffffffffff80821115612cb557600080fd5b612cc187838801612b58565b94506020860135915080821115612cd757600080fd5b50612ce486828701612b58565b925050612cf48560408601612a40565b90509250925092565b634e487b7160e01b600052602160045260246000fd5b60048110612d3157634e487b7160e01b600052602160045260246000fd5b9052565b60608101612d438286612d13565b602082019390935260400152919050565b60008060408385031215612d6757600080fd5b612d7083612818565b91506129db60208401612818565b600181811c90821680612d9257607f821691505b602082108103612db257634e487b7160e01b600052602260045260246000fd5b50919050565b634e487b7160e01b600052601160045260246000fd5b8082018082111561088b5761088b612db8565b634e487b7160e01b600052603260045260246000fd5b600060018201612e0957612e09612db8565b5060010190565b601f821115610b2257600081815260208120601f850160051c81016020861015612e375750805b601f850160051c820191505b81811015612e5657828155600101612e43565b505050505050565b815167ffffffffffffffff811115612e7857612e7861285e565b612e8c81612e868454612d7e565b84612e10565b602080601f831160018114612ec15760008415612ea95750858301515b600019600386901b1c1916600185901b178555612e56565b600085815260208120601f198616915b82811015612ef057888601518255948401946001909101908401612ed1565b5085821015612f0e5787850151600019600388901b60f8161c191681555b5050505050600190811b01905550565b6000808454612f2c81612d7e565b60018281168015612f445760018114612f5957612f88565b60ff1984168752821515830287019450612f88565b8860005260208060002060005b85811015612f7f5781548a820152908401908201612f66565b50505082870194505b505050508351612f9c81836020880161279c565b64173539b7b760d91b9101908152600501949350505050565b8181038181111561088b5761088b612db8565b808202811582820484141761088b5761088b612db8565b60808101612fed8287612d13565b6001600160a01b039490941660208201526040810192909252606090910152919050565b6001600160a01b0385811682528416602082015260408101839052608060608201819052600090613044908301846127c0565b9695505050505050565b60006020828403121561306057600080fd5b815161143181612769565b634e487b7160e01b600052603160045260246000fdfec1f6fe24621ce81ec5827caf0253cadb74709b061630e6b55e8237170593200080bb2b638cc20bc4d0a60d66940f3ab4a00c1d7b313497ca82fb0b4ab007930065d7a28e3265b37a6474929f336521b332c1681b933f6cb9f3376673440d862a02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b6268003245113bed6f118117baf4bc349c329b283dd34031e127d8a137e79ea092d900cd5ed15c6e187e77e9aee88184c21f4f2182ab5827cb3b7e07fbedcd63f03300a26469706673582212201958f0094b93a0f10b9ecc0d4b5f2538c464701c337ceffd7b68d392f48e9a3e64736f6c63430008140033',
  devdoc: {
    errors: {
      'AccessControlBadConfirmation()': [
        {
          details:
            'The caller of a function is not the expected one. NOTE: Don\'t confuse with {AccessControlUnauthorizedAccount}.',
        },
      ],
      'AccessControlUnauthorizedAccount(address,bytes32)': [
        {
          details: 'The `account` is missing a role.',
        },
      ],
      'ERC721IncorrectOwner(address,uint256,address)': [
        {
          details:
            'Indicates an error related to the ownership over a particular token. Used in transfers.',
          params: {
            owner: 'Address of the current owner of a token.',
            sender: 'Address whose tokens are being transferred.',
            tokenId: 'Identifier number of a token.',
          },
        },
      ],
      'ERC721InsufficientApproval(address,uint256)': [
        {
          details:
            'Indicates a failure with the `operator`’s approval. Used in transfers.',
          params: {
            operator:
              'Address that may be allowed to operate on tokens without being their owner.',
            tokenId: 'Identifier number of a token.',
          },
        },
      ],
      'ERC721InvalidApprover(address)': [
        {
          details:
            'Indicates a failure with the `approver` of a token to be approved. Used in approvals.',
          params: {
            approver: 'Address initiating an approval operation.',
          },
        },
      ],
      'ERC721InvalidOperator(address)': [
        {
          details:
            'Indicates a failure with the `operator` to be approved. Used in approvals.',
          params: {
            operator:
              'Address that may be allowed to operate on tokens without being their owner.',
          },
        },
      ],
      'ERC721InvalidOwner(address)': [
        {
          details:
            'Indicates that an address can\'t be an owner. For example, `address(0)` is a forbidden owner in EIP-20. Used in balance queries.',
          params: {
            owner: 'Address of the current owner of a token.',
          },
        },
      ],
      'ERC721InvalidReceiver(address)': [
        {
          details:
            'Indicates a failure with the token `receiver`. Used in transfers.',
          params: {
            receiver: 'Address to which tokens are being transferred.',
          },
        },
      ],
      'ERC721InvalidSender(address)': [
        {
          details:
            'Indicates a failure with the token `sender`. Used in transfers.',
          params: {
            sender: 'Address whose tokens are being transferred.',
          },
        },
      ],
      'ERC721NonexistentToken(uint256)': [
        {
          details: 'Indicates a `tokenId` whose `owner` is the zero address.',
          params: {
            tokenId: 'Identifier number of a token.',
          },
        },
      ],
      'EnforcedPause()': [
        {
          details: 'The operation failed because the contract is paused.',
        },
      ],
      'ExpectedPause()': [
        {
          details: 'The operation failed because the contract is not paused.',
        },
      ],
      'InvalidInitialization()': [
        {
          details: 'The contract is already initialized.',
        },
      ],
      'NotInitializing()': [
        {
          details: 'The contract is not initializing.',
        },
      ],
      'ReentrancyGuardReentrantCall()': [
        {
          details: 'Unauthorized reentrant call.',
        },
      ],
    },
    events: {
      'Approval(address,address,uint256)': {
        details:
          'Emitted when `owner` enables `approved` to manage the `tokenId` token.',
      },
      'ApprovalForAll(address,address,bool)': {
        details:
          'Emitted when `owner` enables or disables (`approved`) `operator` to manage all of its assets.',
      },
      'BatchMetadataUpdate(uint256,uint256)': {
        details:
          'This event emits when the metadata of a range of tokens is changed. So that the third-party platforms such as NFT market could timely update the images and related attributes of the NFTs.',
      },
      'Initialized(uint64)': {
        details:
          'Triggered when the contract has been initialized or reinitialized.',
      },
      'MetadataUpdate(uint256)': {
        details:
          'This event emits when the metadata of a token is changed. So that the third-party platforms such as NFT market could timely update the images and related attributes of the NFT.',
      },
      'Paused(address)': {
        details: 'Emitted when the pause is triggered by `account`.',
      },
      'RoleAdminChanged(bytes32,bytes32,bytes32)': {
        details:
          'Emitted when `newAdminRole` is set as ``role``\'s admin role, replacing `previousAdminRole` `DEFAULT_ADMIN_ROLE` is the starting admin for all roles, despite {RoleAdminChanged} not being emitted signaling this.',
      },
      'RoleGranted(bytes32,address,address)': {
        details:
          'Emitted when `account` is granted `role`. `sender` is the account that originated the contract call, an admin role bearer except when using {AccessControl-_setupRole}.',
      },
      'RoleRevoked(bytes32,address,address)': {
        details:
          'Emitted when `account` is revoked `role`. `sender` is the account that originated the contract call:   - if using `revokeRole`, it is the admin role bearer   - if using `renounceRole`, it is the role bearer (i.e. `account`)',
      },
      'Transfer(address,address,uint256)': {
        details:
          'Emitted when `tokenId` token is transferred from `from` to `to`.',
      },
      'Unpaused(address)': {
        details: 'Emitted when the pause is lifted by `account`.',
      },
    },
    kind: 'dev',
    methods: {
      'approve(address,uint256)': {
        details: 'See {IERC721-approve}.',
      },
      'balanceOf(address)': {
        details: 'See {IERC721-balanceOf}.',
      },
      'getApproved(uint256)': {
        details: 'See {IERC721-getApproved}.',
      },
      'getRoleAdmin(bytes32)': {
        details:
          'Returns the admin role that controls `role`. See {grantRole} and {revokeRole}. To change a role\'s admin, use {_setRoleAdmin}.',
      },
      'getRoleMember(bytes32,uint256)': {
        details:
          'Returns one of the accounts that have `role`. `index` must be a value between 0 and {getRoleMemberCount}, non-inclusive. Role bearers are not sorted in any particular way, and their ordering may change at any point. WARNING: When using {getRoleMember} and {getRoleMemberCount}, make sure you perform all queries on the same block. See the following https://forum.openzeppelin.com/t/iterating-over-elements-on-enumerableset-in-openzeppelin-contracts/2296[forum post] for more information.',
      },
      'getRoleMemberCount(bytes32)': {
        details:
          'Returns the number of accounts that have `role`. Can be used together with {getRoleMember} to enumerate all bearers of a role.',
      },
      'grantRole(bytes32,address)': {
        details:
          'Grants `role` to `account`. If `account` had not been already granted `role`, emits a {RoleGranted} event. Requirements: - the caller must have ``role``\'s admin role. May emit a {RoleGranted} event.',
      },
      'hasRole(bytes32,address)': {
        details: 'Returns `true` if `account` has been granted `role`.',
      },
      'isApprovedForAll(address,address)': {
        details: 'See {IERC721-isApprovedForAll}.',
      },
      'name()': {
        details: 'See {IERC721Metadata-name}.',
      },
      'ownerOf(uint256)': {
        details: 'See {IERC721-ownerOf}.',
      },
      'paused()': {
        details: 'Returns true if the contract is paused, and false otherwise.',
      },
      'purchasable(address)': {
        details:
          'get the purchasable quantity and price for a given account at current time.',
        params: {
          account: 'user address',
        },
        returns: {
          p: 'current event period',
          price: 'price',
          qty: 'purchasable quantity for given account',
        },
      },
      'purchase(uint256)': {
        details: 'purchase given quantity NFTs',
        params: {
          qty: 'quantity to purchase',
        },
      },
      'renounceRole(bytes32,address)': {
        details:
          'Revokes `role` from the calling account. Roles are often managed via {grantRole} and {revokeRole}: this function\'s purpose is to provide a mechanism for accounts to lose their privileges if they are compromised (such as when a trusted device is misplaced). If the calling account had been revoked `role`, emits a {RoleRevoked} event. Requirements: - the caller must be `callerConfirmation`. May emit a {RoleRevoked} event.',
      },
      'revokeRole(bytes32,address)': {
        details:
          'Revokes `role` from `account`. If `account` had been granted `role`, emits a {RoleRevoked} event. Requirements: - the caller must have ``role``\'s admin role. May emit a {RoleRevoked} event.',
      },
      'safeTransferFrom(address,address,uint256)': {
        details: 'See {IERC721-safeTransferFrom}.',
      },
      'safeTransferFrom(address,address,uint256,bytes)': {
        details: 'See {IERC721-safeTransferFrom}.',
      },
      'setApprovalForAll(address,bool)': {
        details: 'See {IERC721-setApprovalForAll}.',
      },
      'symbol()': {
        details: 'See {IERC721Metadata-symbol}.',
      },
      'transferFrom(address,address,uint256)': {
        details: 'See {IERC721-transferFrom}.',
      },
    },
    version: 1,
  },
  userdoc: {
    kind: 'user',
    methods: {},
    version: 1,
  },
  storageLayout: {
    storage: [],
    types: null,
  },
}
