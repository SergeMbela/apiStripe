declare module 'ngrok' {
  interface ConnectOptions {
    proto?: 'http' | 'https' | 'tcp';
    addr: number | string;
    authtoken?: string;
    subdomain?: string;
    region?: string;
    onStatusChange?: (status: string) => void;
  }

  function connect(options?: ConnectOptions): Promise<string>;
  function disconnect(): Promise<void>;
  function kill(): Promise<void>;

  export { connect, disconnect, kill };
  export default { connect, disconnect, kill };
}
