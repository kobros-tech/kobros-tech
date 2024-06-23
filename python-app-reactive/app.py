from flask import Flask, render_template, make_response

app = Flask(__name__)

@app.route("/sitemap")
def sitemap():
    resp = make_response(render_template('sitemap.xml', username='Alkobrosly'))
    resp.headers['Content-type'] = 'text/xml; charset=utf-8'
    return resp

@app.route("/")
def index():
     return render_template('index.html')

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/services")
def services():
    return render_template("services.html")

@app.route("/checkout")
def checkout():
    return render_template("checkout.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

if __name__ == "__main__":
 app.run(debug=True,host="0.0.0.0")
