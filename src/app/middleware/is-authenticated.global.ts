export default function ({
  store,
  redirect,
}: {
  store: any;
  redirect: (path: string) => void;
}) {
  if (!store.state.authenticated) {
    return redirect("/login");
  }
}
