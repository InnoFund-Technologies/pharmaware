import {
  Bucket,
  Cluster,
  Collection,
  connect,
  GetResult,
  QueryResult,
} from 'couchbase';

export default async function main() {
  const clusterConnStr = 'couchbases://cb.<your-endpoint>.cloud.couchbase.com';
  const username = 'Pharmaware';
  const password = 'RzR7xXUuJ8ZVUGE';
  const bucketName = 'travel-sample';

  const cluster: Cluster = await connect(clusterConnStr, {
    username,
    password,
    timeouts: {
      kvTimeout: 10000, // milliseconds
    },
  });

  // return cluster;

  // const bucket: Bucket = cluster.bucket(bucketName);

  // const collection: Collection = bucket
  //   .scope('tenant_agent_00')
  //   .collection('users');

  // // Get a reference to the default collection, required only for older Couchbase server versions
  // const COLLECTION_DEFAULT: Collection = bucket.defaultCollection();

  // interface User {
  //   type: string;
  //   name: string;
  //   email: string;
  //   interests: string[];
  // }

  // const user: User = {
  //   type: 'user',
  //   name: 'Michael',
  //   email: 'michael123@test.com',
  //   interests: ['Swimming', 'Rowing'],
  // };

  // await collection.upsert('michael123', user);

  // // Load the Document and print it
  // // Prints Content and Metadata of the stored document
  // const getResult: GetResult = await collection.get('michael123');
  // console.log('Get Result:', getResult);

  // // Perform a N1QL Query
  // const queryResult: QueryResult = await bucket
  //   .scope('inventory')
  //   .query('SELECT name FROM `airline` WHERE country=$1 LIMIT 10', {
  //     parameters: ['United States'],
  //   });
  // console.log('Query Results:');
  // queryResult.rows.forEach((row) => {
  //   console.log(row);
  // });
}
