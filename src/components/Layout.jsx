const Layout = ({children}) => {
    return ( 
        <div className="w-full h-screen mx-auto p-2 lg:p-5 bg-slate-200 flex flex-col gap-5 justify-center items-center">
            {children}
        </div>
     );
}
 
export default Layout;