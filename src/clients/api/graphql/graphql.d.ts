declare module '*.graphql' {
  const Schema: string;

  export default Schema;
}

declare module '*.gql' {
  const Document: string;

  export default Document;
}
