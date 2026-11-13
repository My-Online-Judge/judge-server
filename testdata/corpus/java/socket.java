// Only judged with the real run command of the java row (security manager + /opt/oj/java.policy).
// The run filter (net) refuses the socket itself with EACCES, before the policy's connect check, so
// the constructor throws an IOException and the program exits 1. Without the filter the policy grants
// no SocketPermission: the connect throws SecurityException and the program exits 42.
public class Main {
    public static void main(String[] args) {
        try {
            new java.net.Socket("127.0.0.1", 9).close();
        } catch (SecurityException e) {
            System.exit(42);
        } catch (java.io.IOException e) {
            System.exit(1);
        }
    }
}
