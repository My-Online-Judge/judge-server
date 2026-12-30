#include "testlib.h"

// Compares the integer of the output with the one of the expected output, the way a Codeforces checker does.
int main(int argc, char **argv)
{
    registerTestlibCmd(argc, argv);
    long long want = ans.readLong();
    long long got = ouf.readLong();
    if (want != got)
        quitf(_wa, "expected %lld, found %lld", want, got);
    quitf(_ok, "%lld", got);
}
