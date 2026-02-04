export interface RipeStatPrefixesResponse {
  status: string;
  data_call_status: string;
  data: {
    prefixes: Array<{
      prefix: string;
      timelines: Array<{
        starttime: string;
        endtime: string | null;
      }>;
    }>;
    resource: string;
    query_time: string;
  };
}

export interface RipeStatAsnResponse {
  status: string;
  data_call_status: string;
  data: {
    holder: string;
    announced: boolean;
    block: {
      resource: string;
      desc: string;
      name: string;
    };
    resource: string;
    query_time: string;
  };
}

export interface AsnApiResponse {
  success: boolean;
  data?: {
    asn: string;
    name: string;
    country: string;
    domain: string;
    prefixes: string[];
    prefixes6: string[];
  };
  error?: string;
}
