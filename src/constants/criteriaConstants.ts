import { WordListType } from "../preferences/CriteriaForm";

const twoToFive = "2 - 5 characters";
const sixToTwelve = "6 - 12 characters";
const thirteenToSixteen = "12 - 16 characters";
const noLimit = "no limit";

const varLengthOptions = [twoToFive, sixToTwelve, thirteenToSixteen, noLimit];


const uptoFive = "upto 5";
const uptoTen = "upto 10";
const uptoFifteen = "upto 15";

const numberToGenOptions = [uptoFive, uptoTen, uptoFifteen];

enum CasingOptions {
  camelCase = "camelCase",
  pascalCase = "PascalCase",
  snakeCase = "snake_case",
  kebabCase = "kebab-case"
}

const boolPrefixList: WordListType[] = [
  {
    id: "6501774c-494b-409f-a764-4e27d5034fcc",
    item: "should"
  },
  {
    id: "b099aa52-b75c-4add-b3af-4ee1549c28ad",
    item: "is"
  },
  {
    id: "80ab69ab-4d0a-4628-8960-0d9567dbf2bd",
    item: "do"
  },
  {
    id: "3baa3079-bad8-46f1-baba-dc77f29402a3",
    item: "does"
  },
  {
    id: "52ca76d0-dba2-450f-9384-5cda4866e2af",
    item: "has"
  },
  {
    id: "afe0a0c4-59ba-44f5-b268-fff79ca831ee",
    item: "can"
  }
];

const boundaryPrefixList: WordListType[] = [
  {
    id: "e1dcb289-c370-4fcb-aa6e-890e67b01f66",
    item: "min"
  },
  {
    id: "6683f5f0-f9b0-4fea-af24-7cfb9c2b792c",
    item: "max"
  },
];
const statePrefixList: WordListType[] = [
  {
    id: "908e3bcc-8efb-47b8-9eb6-3a98e700e08d",
    item: "prev"
  },
  {
    id: "c20f2749-35f6-4368-bc09-6a39e37ae5e3",
    item: "next"
  },
  {
    id: "8748ded1-18da-44de-b859-60ef7dac9fe3",
    item: "current"
  },
  {
    id: "efb7c9d8-55ba-49be-ad4f-45c35ea0ed40",
    item: "initial"
  },
];
const dataPrefixList: WordListType[] = [
  {
    id: "7df01fc4-7648-4103-beb5-a5ea61961587",
    item: "raw"
  },
  {
    id: "8ec230a1-e0c8-495a-8359-fbaf7faf1680",
    item: "total"
  },
  {
    id: "750da2a7-cd3b-4ce2-85d4-b305278e7487",
    item: "default"
  }
];
const otherPrefixList: string[] = [];
const actionWordsList: string[] = [];

const dataActionList: WordListType[] = [
  {
    id: "ccbe8e60-b903-48f8-9208-c0b302b3aa43",
    item: "get"
  },
  {
    id: "89c82bc1-d0b9-4e4d-8f36-65a9584c78fc",
    item: "fetch"
  },
  {
    id: "d89d390d-1a01-4613-aa8a-bb59e512454c",
    item: "load"
  }
];

const mutationActionList: WordListType[] = [
  {
    id: "7dc5b5b6-a51b-4b9f-9d9b-47c6f2c03ce3",
    item: "set"
  },
  {
    id: "d37951a9-f63b-457c-b89f-db727a87704f",
    item: "update"
  },
  {
    id: "cfc996b8-cebc-4b21-be69-948f74a63c62",
    item: "create"
  },
  {
    id: "b111466c-a73f-4f6b-93d7-0169cb7ce2fc",
    item: "delete"
  },
  {
    id: "ac722805-e2f9-496f-a804-3d2881a7657c",
    item: "remove"
  }
];
const transformationActionList: WordListType[] = [
  {
    id: "1efb6ec0-2b07-465e-a6c4-9f3edddbcace",
    item: "parse"
  },
  {
    id: "a5ecee76-5f78-4dc0-84ce-2ca15bcee3c3",
    item: "format"
  },
  {
    id: "14f4a111-038f-4077-bb73-df8c0a9c1204",
    item: "convert"
  },
  {
    id: "21b743ef-f516-44b5-9b21-957e3edbef86",
    item: "transform"
  },
  {
    id: "9836c004-c209-4c16-8ff7-8006ec6aae35",
    item: "compose"
  }
];
const collectionActionList: WordListType[] = [
  {
    id: "533e54ea-180d-4865-bc23-51a9e4c61250",
    item: "filter"
  },
  {
    id: "952b49e0-3ab6-4a6a-b3b5-275cde004e22",
    item: "sort"
  },
  {
    id: "72a532e7-182b-4788-89e8-75a935ecb5cc",
    item: "map"
  },
  {
    id: "c4f82bf2-a50f-4008-ab3d-ce68f84afe28",
    item: "reduce"
  },
  {
    id: "d7fed7a5-7132-4365-9798-60be6c167186",
    item: "merge"
  }
];
const uiLifecycleActionList: WordListType[] = [
  {
    id: "8cebd1c9-923b-4719-9ae9-5966861af263",
    item: "render"
  },
  {
    id: "fdc4bba3-9b54-4b54-a237-3762d649aa56",
    item: "show"
  },
  {
    id: "759401ba-9965-4d48-87a3-672a38ba9d05",
    item: "hide"
  },
  {
    id: "dbbf0db1-6394-4e0c-ae6c-4967959a5535",
    item: "toggle"
  },
  {
    id: "590a6588-cf7b-4d7f-8606-6f40f1c49de1",
    item: "open"
  },
  {
    id: "1c5efc64-634e-4b18-8f2b-0cf6fa6680ee",
    item: "close"
  }
];

const eventsActionList: WordListType[] = [
  {
    id: "be0499f7-5f34-46ac-8985-98eb1d8a25ea",
    item: "handle"
  },
  {
    id: "f451553e-70a8-4e45-9b68-8ad0b15dcd44",
    item: "dispatch"
  },
  {
    id: "c0073d6d-af34-4ec0-ab64-929561873f3e",
    item: "emit"
  },
  {
    id: "628e0e09-103a-46c3-ba43-7233ab8d5849",
    item: "trigger"
  },
  {
    id: "551afd4a-047b-45dd-8108-b83d24d6e1c5",
    item: "subscribe"
  }
];
const ioActionList: WordListType[] = [
  {
    id: "36b676bf-c775-4c7a-9373-e3ad429ab957",
    item: "upload"
  },
  {
    id: "fd79af5b-600d-4ff5-a356-1d100f0df34f",
    item: "download"
  },
  {
    id: "81567fc4-291d-4761-97ed-0f8ef06819b6",
    item: "save"
  },
  {
    id: "bd110e05-e2ff-4abe-8309-46645b544245",
    item: "submit"
  }
];
const highContextList: string[] = [];
const domainHCList: WordListType[] = [
  {
    id: "45a9a96c-a2ab-420b-a2e1-104e56270000",
    item: "user"
  },
  {
    id: "227edb36-d83b-4949-8991-6c543b9f74b9",
    item: "auth"
  },
  {
    id: "9cd0906a-51af-4e5a-ad9b-47468f87dc85",
    item: "session"
  },
  {
    id: "1b107062-51fd-413b-aeb4-a140702440f0",
    item: "token"
  }
];
const uiHCList: WordListType[] = [
  {
    id: "0f9f3cb1-e578-469a-86d3-8aa4724277cf",
    item: "modal"
  },
  {
    id: "2bb2c0b6-a397-4c18-aede-21c9c6189469",
    item: "form"
  },
  {
    id: "f4776126-c860-4712-8b31-847381d9ec0c",
    item: "button"
  },
  {
    id: "c09e4155-2cb8-464b-9c0c-ef3ecfc673ba",
    item: "input"
  },
  {
    id: "87e1e2c9-f1a7-4397-a407-273e08d9821e",
    item: "menu"
  }
];
const dataHCList: WordListType[] = [
  {
    id: "d2810771-e1d6-43cc-8b01-211d48ae0de7",
    item: "state"
  },
  {
    id: "a65cebf7-283e-4795-b8c1-1d19a450770f",
    item: "store"
  },
  {
    id: "8a60bff5-4cb0-4e98-8cd4-9d2246df1248",
    item: "config"
  },
  {
    id: "7839ddbe-3d74-4985-b6db-53ea508761c6",
    item: "response"
  }
];
const ecomHCList: WordListType[] = [
  {
    id: "d73a74ec-8f62-4e2d-ab19-bac1540998ab",
    item: "cart"
  },
  {
    id: "09d29747-c3e1-4496-9c89-0f3583cb61c2",
    item: "order"
  },
  {
    id: "746bbb59-b664-4dac-a348-3688415fbe47",
    item: "product"
  }
];
const eventsHCList: WordListType[] = [
  {
    id: "8fffd7b6-e227-43a1-9175-35614fd14315",
    item: "click"
  },
  {
    id: "89c66cbb-ded6-4895-bfa5-20be865a91d7",
    item: "submit"
  },
  {
    id: "50b5d97a-19fb-49c4-9250-dec8cd4a885f",
    item: "change"
  },
  {
    id: "730e3598-6268-4105-bbdc-46be51814d22",
    item: "scroll"
  }
];
const lowContextList: string[] = [];
const qualifiersLCList: WordListType[] = [
  {
    id: "764c1d4c-0d47-4b8e-9f3a-aceb92eac8dd",
    item: "count"
  },
  {
    id: "4e16fb6e-bcc0-476d-90fe-b559231c762f",
    item: "list"
  },
  {
    id: "011afa44-e983-45b5-8cb7-74027fcfb4f5",
    item: "id"
  },
  {
    id: "5e6d41d2-a183-4dd1-82b7-871c81c67f07",
    item: "status"
  },
  {
    id: "f3424e7b-4c48-49ea-a3b3-a1e74ec658fe",
    item: "params"
  },
  {
    id: "227a609c-f77b-4fbd-9c46-6ed20d8ef4f3",
    item: "query"
  }
];
const spatialLCList: WordListType[] = [
  {
    id: "8337c8c4-7279-4e6a-a4ae-1673534d1276",
    item: "outside"
  },
  {
    id: "da092484-3747-4f26-b6e8-5449cb005e8c",
    item: "inside"
  },
  {
    id: "bf96e02b-e510-4b70-bbf6-7c947de9c301",
    item: "before"
  },
  {
    id: "126985f6-c9cc-4490-9d4b-9ad2a74c87e7",
    item: "after"
  }
];
const paginationLCList: WordListType[] = [
  {
    id: "02d943a7-f451-4472-aed2-dd35be21810d",
    item: "offset"
  },
  {
    id: "559eeb8b-8c02-49f0-96bd-0d21ce64a708",
    item: "limit"
  },
  {
    id: "3941f616-e3b5-491b-8419-6518bb4be0f6",
    item: "total"
  }
];


const prefixPortalTitle = "Prefix";
const actionPortalTitle = "Action";
const highContextPortalTitle = "High context";
const lowContextPortalTitle = "Low context";

export { twoToFive, sixToTwelve, thirteenToSixteen, uptoFive, uptoTen, uptoFifteen, noLimit, CasingOptions, numberToGenOptions, varLengthOptions, boolPrefixList, otherPrefixList, actionWordsList, highContextList, lowContextList, boundaryPrefixList, statePrefixList, dataPrefixList, dataActionList, mutationActionList, transformationActionList, collectionActionList, uiLifecycleActionList, eventsActionList, ioActionList, domainHCList, uiHCList, dataHCList, ecomHCList, eventsHCList, qualifiersLCList, spatialLCList, paginationLCList, prefixPortalTitle, actionPortalTitle, highContextPortalTitle, lowContextPortalTitle };
