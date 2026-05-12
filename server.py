from livereload import Server, shell
server = Server()
server.watch('src/')
server.watch('dist/')
server.watch('extra/')
server.watch('*.html')
server.watch('*.css')
server.watch('*.js')
server.serve(root='.')
