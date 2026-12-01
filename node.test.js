"use strict";
"use strict";
Error.stackTraceLimit = 50;
var $;
(function ($) {
})($ || ($ = {}));
module.exports = $;

;
"use strict"

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
	var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
	if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
	else for (var i = decorators.length - 1; i >= 0; i--) if ((d = decorators[i])) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
	return c > 3 && r && Object.defineProperty(target, key, r), r;
};

var $ = ( typeof module === 'object' ) ? ( module['export'+'s'] = globalThis ) : globalThis
$.$$ = $

;
"use strict";
var $;
(function ($) {
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    const mod = require /****/('module');
    const internals = mod.builtinModules;
    function $node_internal_check(name) {
        if (name.startsWith('node:'))
            return true;
        return internals.includes(name);
    }
    $.$node_internal_check = $node_internal_check;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_promise_like(val) {
        try {
            return val && typeof val === 'object' && 'then' in val && typeof val.then === 'function';
        }
        catch {
            return false;
        }
    }
    $.$mol_promise_like = $mol_promise_like;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_fail(error) {
        throw error;
    }
    $.$mol_fail = $mol_fail;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_fail_hidden(error) {
        throw error; /// Use 'Never Pause Here' breakpoint in DevTools or simply blackbox this script
    }
    $.$mol_fail_hidden = $mol_fail_hidden;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const catched = new WeakSet();
    function $mol_fail_catch(error) {
        if (typeof error !== 'object')
            return false;
        if ($mol_promise_like(error))
            $mol_fail_hidden(error);
        if (catched.has(error))
            return false;
        catched.add(error);
        return true;
    }
    $.$mol_fail_catch = $mol_fail_catch;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_try(handler) {
        try {
            return handler();
        }
        catch (error) {
            console.error(error);
            return error;
        }
    }
    $.$mol_try = $mol_try;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_fail_log(error) {
        if ($mol_promise_like(error))
            return false;
        if (!$mol_fail_catch(error))
            return false;
        $mol_try(() => { $mol_fail_hidden(error); });
        return true;
    }
    $.$mol_fail_log = $mol_fail_log;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const path = require /****/('path');
    const mod = require /****/('module');
    const localRequire = mod.createRequire(path.join(process.cwd(), 'package.json'));
    function $node_autoinstall(name) {
        try {
            localRequire.resolve(name);
        }
        catch {
            this.$mol_run.spawn({ command: ['npm', 'install', '--omit=dev', name], dir: '.' });
            try {
                this.$mol_run.spawn({ command: ['npm', 'install', '--omit=dev', '@types/' + name], dir: '.' });
            }
            catch (e) {
                if (this.$mol_promise_like(e))
                    this.$mol_fail_hidden(e);
                this.$mol_fail_log(e);
            }
        }
    }
    $.$node_autoinstall = $node_autoinstall;
})($ || ($ = {}));

;
"use strict";
var $node = new Proxy({ require }, {
    get(target, name, wrapper) {
        if (target[name])
            return target[name];
        if ($.$node_internal_check(name))
            return target.require(name);
        if (name[0] === '.')
            return target.require(name);
        $.$node_autoinstall(name);
        return target.require(name);
    },
    set(target, name, value) {
        target[name] = value;
        return true;
    },
});
require = (req => Object.assign(function require(name) {
    return $node[name];
}, req))(require);

;
"use strict";
var $;
(function ($) {
    const named = new WeakSet();
    function $mol_func_name(func) {
        let name = func.name;
        if (name?.length > 1)
            return name;
        if (named.has(func))
            return name;
        for (let key in this) {
            try {
                if (this[key] !== func)
                    continue;
                name = key;
                Object.defineProperty(func, 'name', { value: name });
                break;
            }
            catch { }
        }
        named.add(func);
        return name;
    }
    $.$mol_func_name = $mol_func_name;
    function $mol_func_name_from(target, source) {
        Object.defineProperty(target, 'name', { value: source.name });
        return target;
    }
    $.$mol_func_name_from = $mol_func_name_from;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function cause_serialize(cause) {
        return JSON.stringify(cause, null, '  ')
            .replace(/\(/, '<')
            .replace(/\)/, ' >');
    }
    function frame_normalize(frame) {
        return (typeof frame === 'string' ? frame : cause_serialize(frame))
            .trim()
            .replace(/at /gm, '   at ')
            .replace(/^(?!    +at )(.*)/gm, '    at | $1 (#)');
    }
    class $mol_error_mix extends AggregateError {
        cause;
        name = $$.$mol_func_name(this.constructor).replace(/^\$/, '') + '_Error';
        constructor(message, cause = {}, ...errors) {
            super(errors, message, { cause });
            this.cause = cause;
            const desc = Object.getOwnPropertyDescriptor(this, 'stack');
            const stack_get = () => desc?.get?.() ?? super.stack ?? desc?.value ?? this.message;
            Object.defineProperty(this, 'stack', {
                get: () => stack_get() + '\n' + [
                    this.cause ?? 'no cause',
                    ...this.errors.flatMap(e => [
                        String(e.stack),
                        ...e instanceof $mol_error_mix || !e.cause ? [] : [e.cause]
                    ])
                ].map(frame_normalize).join('\n')
            });
            // в nodejs, что б не дублировалось cause в консоли
            Object.defineProperty(this, 'cause', {
                get: () => cause
            });
        }
        static [Symbol.toPrimitive]() {
            return this.toString();
        }
        static toString() {
            return $$.$mol_func_name(this);
        }
        static make(...params) {
            return new this(...params);
        }
    }
    $.$mol_error_mix = $mol_error_mix;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_ambient_ref = Symbol('$mol_ambient_ref');
    function $mol_ambient(overrides) {
        return Object.setPrototypeOf(overrides, this || $);
    }
    $.$mol_ambient = $mol_ambient;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const instances = new WeakSet();
    /**
     * Proxy that delegates all to lazy returned target.
     *
     * 	$mol_delegate( Array.prototype , ()=> fetch_array() )
     */
    function $mol_delegate(proto, target) {
        const proxy = new Proxy(proto, {
            get: (_, field) => {
                const obj = target();
                let val = Reflect.get(obj, field);
                if (typeof val === 'function') {
                    val = val.bind(obj);
                }
                return val;
            },
            has: (_, field) => Reflect.has(target(), field),
            set: (_, field, value) => Reflect.set(target(), field, value),
            getOwnPropertyDescriptor: (_, field) => Reflect.getOwnPropertyDescriptor(target(), field),
            ownKeys: () => Reflect.ownKeys(target()),
            getPrototypeOf: () => Reflect.getPrototypeOf(target()),
            setPrototypeOf: (_, donor) => Reflect.setPrototypeOf(target(), donor),
            isExtensible: () => Reflect.isExtensible(target()),
            preventExtensions: () => Reflect.preventExtensions(target()),
            apply: (_, self, args) => Reflect.apply(target(), self, args),
            construct: (_, args, retarget) => Reflect.construct(target(), args, retarget),
            defineProperty: (_, field, descr) => Reflect.defineProperty(target(), field, descr),
            deleteProperty: (_, field) => Reflect.deleteProperty(target(), field),
        });
        instances.add(proxy);
        return proxy;
    }
    $.$mol_delegate = $mol_delegate;
    Reflect.defineProperty($mol_delegate, Symbol.hasInstance, {
        value: (obj) => instances.has(obj),
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_owning_map = new WeakMap();
    function $mol_owning_allow(having) {
        try {
            if (!having)
                return false;
            if (typeof having !== 'object' && typeof having !== 'function')
                return false;
            if (having instanceof $mol_delegate)
                return false;
            if (typeof having['destructor'] !== 'function')
                return false;
            return true;
        }
        catch {
            return false;
        }
    }
    $.$mol_owning_allow = $mol_owning_allow;
    function $mol_owning_get(having, Owner) {
        if (!$mol_owning_allow(having))
            return null;
        while (true) {
            const owner = $.$mol_owning_map.get(having);
            if (!owner)
                return owner;
            if (!Owner)
                return owner;
            if (owner instanceof Owner)
                return owner;
            having = owner;
        }
    }
    $.$mol_owning_get = $mol_owning_get;
    function $mol_owning_check(owner, having) {
        if (!$mol_owning_allow(having))
            return false;
        if ($.$mol_owning_map.get(having) !== owner)
            return false;
        return true;
    }
    $.$mol_owning_check = $mol_owning_check;
    function $mol_owning_catch(owner, having) {
        if (!$mol_owning_allow(having))
            return false;
        if ($.$mol_owning_map.get(having))
            return false;
        $.$mol_owning_map.set(having, owner);
        return true;
    }
    $.$mol_owning_catch = $mol_owning_catch;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $.$mol_key_handle = Symbol.for('$mol_key_handle');
    $.$mol_key_store = new WeakMap();
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    if (!Symbol.dispose)
        Symbol.dispose = Symbol('Symbol.dispose');
    class $mol_object2 {
        static $ = $;
        [Symbol.toStringTag];
        [$mol_ambient_ref] = null;
        get $() {
            if (this[$mol_ambient_ref])
                return this[$mol_ambient_ref];
            const owner = $mol_owning_get(this);
            return this[$mol_ambient_ref] = owner?.$ || this.constructor.$ || $mol_object2.$;
        }
        set $(next) {
            if (this[$mol_ambient_ref])
                $mol_fail_hidden(new Error('Context already defined'));
            this[$mol_ambient_ref] = next;
        }
        static create(init) {
            const obj = new this;
            if (init)
                init(obj);
            return obj;
        }
        static [Symbol.toPrimitive]() {
            return this.toString();
        }
        static toString() {
            return this[Symbol.toStringTag] || this.$.$mol_func_name(this);
        }
        static toJSON() {
            return this.toString();
        }
        static [$mol_key_handle]() {
            return this.toString();
        }
        destructor() { }
        static destructor() { }
        [Symbol.dispose]() {
            this.destructor();
        }
        //[ Symbol.toPrimitive ]( hint: string ) {
        //	return hint === 'number' ? this.valueOf() : this.toString()
        //}
        toString() {
            return this[Symbol.toStringTag] || this.constructor.name + '<>';
        }
    }
    $.$mol_object2 = $mol_object2;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    let $$;
    (function ($$) {
        let $;
    })($$ = $_1.$$ || ($_1.$$ = {}));
    $_1.$mol_object_field = Symbol('$mol_object_field');
    class $mol_object extends $mol_object2 {
        static make(config) {
            return super.create(obj => {
                for (let key in config)
                    obj[key] = config[key];
            });
        }
    }
    $_1.$mol_object = $mol_object;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_env() {
        return {};
    }
    $.$mol_env = $mol_env;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_env = function $mol_env() {
        return this.process.env;
    };
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Generates unique identifier. */
    function $mol_guid(length = 8, exists = () => false) {
        for (;;) {
            let id = Math.random().toString(36).substring(2, length + 2).toUpperCase();
            if (exists(id))
                continue;
            return id;
        }
    }
    $.$mol_guid = $mol_guid;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Special status statuses. */
    let $mol_wire_cursor;
    (function ($mol_wire_cursor) {
        /** Update required. */
        $mol_wire_cursor[$mol_wire_cursor["stale"] = -1] = "stale";
        /** Some of (transitive) pub update required. */
        $mol_wire_cursor[$mol_wire_cursor["doubt"] = -2] = "doubt";
        /** Actual state but may be dropped. */
        $mol_wire_cursor[$mol_wire_cursor["fresh"] = -3] = "fresh";
        /** State will never be changed. */
        $mol_wire_cursor[$mol_wire_cursor["final"] = -4] = "final";
    })($mol_wire_cursor = $.$mol_wire_cursor || ($.$mol_wire_cursor = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Collects subscribers in compact array. 28B
     */
    class $mol_wire_pub extends Object {
        constructor(id = `$mol_wire_pub:${$mol_guid()}`) {
            super();
            this[Symbol.toStringTag] = id;
        }
        [Symbol.toStringTag];
        data = [];
        // Derived objects should be Arrays.
        static get [Symbol.species]() {
            return Array;
        }
        /**
         * Index of first subscriber.
         */
        sub_from = 0; // 4B
        /**
         * All current subscribers.
         */
        get sub_list() {
            const res = [];
            for (let i = this.sub_from; i < this.data.length; i += 2) {
                res.push(this.data[i]);
            }
            return res;
        }
        /**
         * Has any subscribers or not.
         */
        get sub_empty() {
            return this.sub_from === this.data.length;
        }
        /**
         * Subscribe subscriber to this publisher events and return position of subscriber that required to unsubscribe.
         */
        sub_on(sub, pub_pos) {
            const pos = this.data.length;
            this.data.push(sub, pub_pos);
            return pos;
        }
        /**
         * Unsubscribe subscriber from this publisher events by subscriber position provided by `on(pub)`.
         */
        sub_off(sub_pos) {
            if (!(sub_pos < this.data.length)) {
                $mol_fail(new Error(`Wrong pos ${sub_pos}`));
            }
            const end = this.data.length - 2;
            if (sub_pos !== end) {
                this.peer_move(end, sub_pos);
            }
            this.data.length = end;
            if (end === this.sub_from)
                this.reap();
        }
        /**
         * Called when last sub was unsubscribed.
         **/
        reap() { }
        /**
         * Autowire this publisher with current subscriber.
         **/
        promote() {
            $mol_wire_auto()?.track_next(this);
        }
        /**
         * Enforce actualization. Should not throw errors.
         */
        fresh() { }
        /**
         * Allow to put data to caches in the subtree.
         */
        complete() { }
        get incompleted() {
            return false;
        }
        /**
         * Notify subscribers about self changes.
         */
        emit(quant = $mol_wire_cursor.stale) {
            for (let i = this.sub_from; i < this.data.length; i += 2) {
                ;
                this.data[i].absorb(quant, this.data[i + 1]);
            }
        }
        /**
         * Moves peer from one position to another. Doesn't clear data at old position!
         */
        peer_move(from_pos, to_pos) {
            const peer = this.data[from_pos];
            const self_pos = this.data[from_pos + 1];
            this.data[to_pos] = peer;
            this.data[to_pos + 1] = self_pos;
            peer.peer_repos(self_pos, to_pos);
        }
        /**
         * Updates self position in the peer.
         */
        peer_repos(peer_pos, self_pos) {
            this.data[peer_pos + 1] = self_pos;
        }
    }
    $.$mol_wire_pub = $mol_wire_pub;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $.$mol_wire_auto_sub = null;
    /**
     * When fulfilled, all publishers are promoted to this subscriber on access to its.
     */
    function $mol_wire_auto(next = $.$mol_wire_auto_sub) {
        return $.$mol_wire_auto_sub = next;
    }
    $.$mol_wire_auto = $mol_wire_auto;
    /**
     * Affection queue. Used to prevent accidental stack overflow on emit.
     */
    $.$mol_wire_affected = [];
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    // https://docs.google.com/document/d/1FTascZXT9cxfetuPRT2eXPQKXui4nWFivUnS_335T3U/preview#
    $['devtoolsFormatters'] ||= [];
    function $mol_dev_format_register(config) {
        $['devtoolsFormatters'].push(config);
    }
    $.$mol_dev_format_register = $mol_dev_format_register;
    $.$mol_dev_format_head = Symbol('$mol_dev_format_head');
    $.$mol_dev_format_body = Symbol('$mol_dev_format_body');
    function $mol_dev_format_button(label, click) {
        return $mol_dev_format_auto({
            [$.$mol_dev_format_head]() {
                return $.$mol_dev_format_span({ color: 'cornflowerblue' }, label);
            },
            [$.$mol_dev_format_body]() {
                Promise.resolve().then(click);
                return $.$mol_dev_format_span({});
            }
        });
    }
    $mol_dev_format_register({
        header: (val, config = false) => {
            if (config)
                return null;
            if (!val)
                return null;
            if ($.$mol_dev_format_head in val) {
                try {
                    return val[$.$mol_dev_format_head]();
                }
                catch (error) {
                    return $.$mol_dev_format_accent($mol_dev_format_native(val), '💨', $mol_dev_format_native(error), '');
                }
            }
            if (typeof val === 'function') {
                return $mol_dev_format_native(val);
            }
            if (val instanceof Error) {
                return $.$mol_dev_format_span({}, $mol_dev_format_native(val), ' ', $mol_dev_format_button('throw', () => $mol_fail_hidden(val)));
            }
            if (val instanceof Promise) {
                return $.$mol_dev_format_shade($mol_dev_format_native(val), ' ', val[Symbol.toStringTag] ?? '');
            }
            if (Symbol.toStringTag in val) {
                return $mol_dev_format_native(val);
            }
            return null;
        },
        hasBody: (val, config = false) => {
            if (config)
                return false;
            if (!val)
                return false;
            // if( Error.isError( val ) ) true
            if (val[$.$mol_dev_format_body])
                return true;
            return false;
        },
        body: (val, config = false) => {
            if (config)
                return null;
            if (!val)
                return null;
            if ($.$mol_dev_format_body in val) {
                try {
                    return val[$.$mol_dev_format_body]();
                }
                catch (error) {
                    return $.$mol_dev_format_accent($mol_dev_format_native(val), '💨', $mol_dev_format_native(error), '');
                }
            }
            // if( Error.isError( val ) ) {
            // 	return $mol_dev_format_native( val )
            // }
            return null;
        },
    });
    function $mol_dev_format_native(obj) {
        if (typeof obj === 'undefined')
            return $.$mol_dev_format_shade('undefined');
        // if( ![ 'object', 'function', 'symbol' ].includes( typeof obj )  ) return obj
        return [
            'object',
            {
                object: obj,
                config: true,
            },
        ];
    }
    $.$mol_dev_format_native = $mol_dev_format_native;
    function $mol_dev_format_auto(obj) {
        if (obj == null)
            return $.$mol_dev_format_shade(String(obj));
        return [
            'object',
            {
                object: obj,
                config: false,
            },
        ];
    }
    $.$mol_dev_format_auto = $mol_dev_format_auto;
    function $mol_dev_format_element(element, style, ...content) {
        const styles = [];
        for (let key in style)
            styles.push(`${key} : ${style[key]}`);
        return [
            element,
            {
                style: styles.join(' ; '),
            },
            ...content,
        ];
    }
    $.$mol_dev_format_element = $mol_dev_format_element;
    $.$mol_dev_format_span = $mol_dev_format_element.bind(null, 'span');
    $.$mol_dev_format_div = $mol_dev_format_element.bind(null, 'div');
    $.$mol_dev_format_ol = $mol_dev_format_element.bind(null, 'ol');
    $.$mol_dev_format_li = $mol_dev_format_element.bind(null, 'li');
    $.$mol_dev_format_table = $mol_dev_format_element.bind(null, 'table');
    $.$mol_dev_format_tr = $mol_dev_format_element.bind(null, 'tr');
    $.$mol_dev_format_td = $mol_dev_format_element.bind(null, 'td');
    $.$mol_dev_format_accent = $.$mol_dev_format_span.bind(null, {
        'color': 'magenta',
    });
    $.$mol_dev_format_strong = $.$mol_dev_format_span.bind(null, {
        'font-weight': 'bold',
    });
    $.$mol_dev_format_string = $.$mol_dev_format_span.bind(null, {
        'color': 'green',
    });
    $.$mol_dev_format_shade = $.$mol_dev_format_span.bind(null, {
        'color': 'gray',
    });
    $.$mol_dev_format_indent = $.$mol_dev_format_div.bind(null, {
        'margin-inline-start': '13px'
    });
    class Stack extends Array {
        // [ Symbol.toPrimitive ]() {
        // 	return this.toString()
        // }
        match(...args) {
            return this.toString().match(...args);
        }
        split(...args) {
            return this.toString().split(...args);
        }
        toString() {
            return this.join('\n');
        }
    }
    class Call extends Object {
        type;
        function;
        method;
        eval;
        source;
        offset;
        pos;
        object;
        flags;
        [Symbol.toStringTag];
        constructor(call) {
            super();
            this.type = call.getTypeName() ?? '';
            this.function = call.getFunctionName() ?? '';
            this.method = call.getMethodName() ?? '';
            if (this.method === this.function)
                this.method = '';
            // const func = c.getFunction()
            this.pos = [call.getEnclosingLineNumber() ?? 0, call.getEnclosingColumnNumber() ?? 0];
            this.eval = call.getEvalOrigin() ?? '';
            this.source = call.getScriptNameOrSourceURL() ?? '';
            this.object = call.getThis();
            this.offset = call.getPosition();
            const flags = [];
            if (call.isAsync())
                flags.push('async');
            if (call.isConstructor())
                flags.push('constructor');
            if (call.isEval())
                flags.push('eval');
            if (call.isNative())
                flags.push('native');
            if (call.isPromiseAll())
                flags.push('PromiseAll');
            if (call.isToplevel())
                flags.push('top');
            this.flags = flags;
            const type = this.type ? this.type + '.' : '';
            const func = this.function || '<anon>';
            const method = this.method ? ' [' + this.method + '] ' : '';
            this[Symbol.toStringTag] = `${type}${func}${method}`;
        }
        [Symbol.toPrimitive]() {
            return this.toString();
        }
        toString() {
            const object = this.object || '';
            const label = this[Symbol.toStringTag];
            const source = `${this.source}:${this.pos.join(':')} #${this.offset}`;
            return `\tat ${object}${label} (${source})`;
        }
        [$.$mol_dev_format_head]() {
            return $.$mol_dev_format_div({}, $mol_dev_format_native(this), $.$mol_dev_format_shade(' '), ...this.object ? [
                $mol_dev_format_native(this.object),
            ] : [], ...this.method ? [$.$mol_dev_format_shade(' ', ' [', this.method, ']')] : [], $.$mol_dev_format_shade(' ', this.flags.join(', ')));
        }
    }
    Error.prepareStackTrace ??= (error, stack) => new Stack(...stack.map(call => new Call(call)));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Publisher that can auto collect other publishers. 32B
     *
     * 	P1 P2 P3 P4 S1 S2 S3
     * 	^           ^
     * 	pubs_from   subs_from
     */
    class $mol_wire_pub_sub extends $mol_wire_pub {
        pub_from = 0; // 4B
        cursor = $mol_wire_cursor.stale; // 4B
        get temp() {
            return false;
        }
        get pub_list() {
            const res = [];
            const max = this.cursor >= 0 ? this.cursor : this.sub_from;
            for (let i = this.pub_from; i < max; i += 2) {
                if (this.data[i])
                    res.push(this.data[i]);
            }
            return res;
        }
        track_on() {
            this.cursor = this.pub_from;
            const sub = $mol_wire_auto();
            $mol_wire_auto(this);
            return sub;
        }
        promote() {
            if (this.cursor >= this.pub_from) {
                $mol_fail(new Error('Circular subscription'));
            }
            super.promote();
        }
        track_next(pub) {
            if (this.cursor < 0)
                $mol_fail(new Error('Promo to non begun sub'));
            if (this.cursor < this.sub_from) {
                const next = this.data[this.cursor];
                if (pub === undefined)
                    return next ?? null;
                if (next === pub) {
                    this.cursor += 2;
                    return next;
                }
                if (next) {
                    if (this.sub_from < this.data.length) {
                        this.peer_move(this.sub_from, this.data.length);
                    }
                    this.peer_move(this.cursor, this.sub_from);
                    this.sub_from += 2;
                }
            }
            else {
                if (pub === undefined)
                    return null;
                if (this.sub_from < this.data.length) {
                    this.peer_move(this.sub_from, this.data.length);
                }
                this.sub_from += 2;
            }
            this.data[this.cursor] = pub;
            this.data[this.cursor + 1] = pub.sub_on(this, this.cursor);
            this.cursor += 2;
            return pub;
        }
        track_off(sub) {
            $mol_wire_auto(sub);
            if (this.cursor < 0) {
                $mol_fail(new Error('End of non begun sub'));
            }
            for (let cursor = this.pub_from; cursor < this.cursor; cursor += 2) {
                const pub = this.data[cursor];
                pub.fresh();
            }
            this.cursor = $mol_wire_cursor.fresh;
        }
        pub_off(sub_pos) {
            this.data[sub_pos] = undefined;
            this.data[sub_pos + 1] = undefined;
        }
        destructor() {
            for (let cursor = this.data.length - 2; cursor >= this.sub_from; cursor -= 2) {
                const sub = this.data[cursor];
                const pos = this.data[cursor + 1];
                sub.pub_off(pos);
            }
            this.data.length = this.sub_from;
            this.cursor = this.pub_from;
            this.track_cut();
            this.cursor = $mol_wire_cursor.stale;
        }
        track_cut() {
            if (this.cursor < this.pub_from) {
                $mol_fail(new Error('Cut of non begun sub'));
            }
            let end = this.data.length;
            for (let cursor = this.cursor; cursor < this.sub_from; cursor += 2) {
                const pub = this.data[cursor];
                pub?.sub_off(this.data[cursor + 1]);
                end -= 2;
                if (this.sub_from <= end)
                    this.peer_move(end, cursor);
            }
            this.data.length = end;
            this.sub_from = this.cursor;
        }
        complete() { }
        complete_pubs() {
            const limit = this.cursor < 0 ? this.sub_from : this.cursor;
            for (let cursor = this.pub_from; cursor < limit; cursor += 2) {
                const pub = this.data[cursor];
                if (pub?.incompleted)
                    return;
            }
            for (let cursor = this.pub_from; cursor < limit; cursor += 2) {
                const pub = this.data[cursor];
                pub?.complete();
            }
        }
        absorb(quant = $mol_wire_cursor.stale, pos = -1) {
            if (this.cursor === $mol_wire_cursor.final)
                return;
            if (this.cursor >= quant)
                return;
            this.cursor = quant;
            this.emit($mol_wire_cursor.doubt);
            // if( pos >= 0 && pos < this.sub_from - 2 ) {
            // 	const pub = this.data[ pos ] as $mol_wire_pub
            // 	if( pub instanceof $mol_wire_task ) return
            // 	for(
            // 		let cursor = this.pub_from;
            // 		cursor < this.sub_from;
            // 		cursor += 2
            // 	) {
            // 		const pub = this.data[ cursor ] as $mol_wire_pub
            // 		if( pub instanceof $mol_wire_task ) {
            // 			pub.destructor()
            // 		}
            // 	}
            // }
        }
        [$mol_dev_format_head]() {
            return $mol_dev_format_native(this);
        }
        /**
         * Is subscribed to any publisher or not.
         */
        get pub_empty() {
            return this.sub_from === this.pub_from;
        }
    }
    $.$mol_wire_pub_sub = $mol_wire_pub_sub;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_tick extends $mol_object2 {
        task;
        static promise = null;
        cancelled = false;
        constructor(task) {
            super();
            this.task = task;
            if (!$mol_after_tick.promise)
                $mol_after_tick.promise = Promise.resolve().then(() => {
                    $mol_after_tick.promise = null;
                });
            $mol_after_tick.promise.then(() => {
                if (this.cancelled)
                    return;
                task();
            });
        }
        destructor() {
            this.cancelled = true;
        }
    }
    $.$mol_after_tick = $mol_after_tick;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const wrappers = new WeakMap();
    /**
     * Suspendable task with support both sync/async api.
     *
     * 	A1 A2 A3 A4 P1 P2 P3 P4 S1 S2 S3
     * 	^           ^           ^
     * 	args_from   pubs_from   subs_from
     **/
    class $mol_wire_fiber extends $mol_wire_pub_sub {
        task;
        host;
        static warm = true;
        static planning = new Set();
        static reaping = new Set();
        static plan_task = null;
        static plan() {
            if (this.plan_task)
                return;
            this.plan_task = new $mol_after_tick(() => {
                try {
                    this.sync();
                }
                finally {
                    $mol_wire_fiber.plan_task = null;
                }
            });
        }
        static sync() {
            // Sync whole fiber graph
            while (this.planning.size) {
                for (const fiber of this.planning) {
                    this.planning.delete(fiber);
                    if (fiber.cursor >= 0)
                        continue;
                    if (fiber.cursor === $mol_wire_cursor.final)
                        continue;
                    fiber.fresh();
                }
            }
            // Collect garbage
            while (this.reaping.size) {
                const fibers = this.reaping;
                this.reaping = new Set;
                for (const fiber of fibers) {
                    if (!fiber.sub_empty)
                        continue;
                    fiber.destructor();
                }
            }
        }
        cache = undefined;
        get args() {
            return this.data.slice(0, this.pub_from);
        }
        result() {
            if ($mol_promise_like(this.cache))
                return;
            if (this.cache instanceof Error)
                return;
            return this.cache;
        }
        get incompleted() {
            return $mol_promise_like(this.cache);
        }
        field() {
            return this.task.name + '()';
        }
        constructor(id, task, host, args) {
            super(id);
            this.task = task;
            this.host = host;
            if (args)
                this.data.push(...args);
            this.pub_from = this.sub_from = args?.length ?? 0;
        }
        plan() {
            $mol_wire_fiber.planning.add(this);
            $mol_wire_fiber.plan();
            return this;
        }
        reap() {
            $mol_wire_fiber.reaping.add(this);
            $mol_wire_fiber.plan();
        }
        toString() {
            return this[Symbol.toStringTag];
        }
        toJSON() {
            return this[Symbol.toStringTag];
        }
        [$mol_dev_format_head]() {
            const cursor = {
                [$mol_wire_cursor.stale]: '🔴',
                [$mol_wire_cursor.doubt]: '🟡',
                [$mol_wire_cursor.fresh]: '🟢',
                [$mol_wire_cursor.final]: '🔵',
            }[this.cursor] ?? this.cursor.toString();
            return $mol_dev_format_div({}, $mol_owning_check(this, this.cache)
                ? $mol_dev_format_shade(cursor)
                : $mol_dev_format_shade(this[Symbol.toStringTag], cursor), $mol_dev_format_auto(this.cache));
        }
        [$mol_dev_format_body]() { return null; }
        get $() {
            return (this.host ?? this.task)['$'];
        }
        emit(quant = $mol_wire_cursor.stale) {
            if (this.sub_empty)
                this.plan();
            else
                super.emit(quant);
        }
        fresh() {
            if (this.cursor === $mol_wire_cursor.fresh)
                return;
            if (this.cursor === $mol_wire_cursor.final)
                return;
            check: if (this.cursor === $mol_wire_cursor.doubt) {
                for (let i = this.pub_from; i < this.sub_from; i += 2) {
                    ;
                    this.data[i]?.fresh();
                    if (this.cursor !== $mol_wire_cursor.doubt)
                        break check;
                }
                this.cursor = $mol_wire_cursor.fresh;
                return;
            }
            const bu = this.track_on();
            let result;
            try {
                switch (this.pub_from) {
                    case 0:
                        result = this.task.call(this.host);
                        break;
                    case 1:
                        result = this.task.call(this.host, this.data[0]);
                        break;
                    default:
                        result = this.task.call(this.host, ...this.args);
                        break;
                }
                if ($mol_promise_like(result)) {
                    if (wrappers.has(result)) {
                        result = wrappers.get(result).then(a => a);
                    }
                    else {
                        const put = (res) => {
                            if (this.cache === result)
                                this.put(res);
                            return res;
                        };
                        wrappers.set(result, result = Object.assign(result.then(put, put), { destructor: result.destructor || (() => { }) }));
                        wrappers.set(result, result);
                        const error = new Error(`Promise in ${this}`);
                        Object.defineProperty(result, 'stack', { get: () => error.stack });
                    }
                }
            }
            catch (error) {
                if (error instanceof Error || $mol_promise_like(error)) {
                    result = error;
                }
                else {
                    result = new Error(String(error), { cause: error });
                }
                if ($mol_promise_like(result)) {
                    if (wrappers.has(result)) {
                        result = wrappers.get(result);
                    }
                    else {
                        const put = (v) => {
                            if (this.cache === result)
                                this.absorb();
                            return v;
                        };
                        wrappers.set(result, result = Object.assign(result.then(put, put), { destructor: result.destructor || (() => { }) }));
                        const error = new Error(`Promise in ${this}`);
                        Object.defineProperty(result, 'stack', { get: () => error.stack });
                    }
                }
            }
            if (!$mol_promise_like(result)) {
                this.track_cut();
            }
            this.track_off(bu);
            this.put(result);
            return this;
        }
        refresh() {
            this.cursor = $mol_wire_cursor.stale;
            this.fresh();
        }
        /**
         * Synchronous execution. Throws Promise when waits async task (SuspenseAPI provider).
         * Should be called inside SuspenseAPI consumer (ie fiber).
         */
        sync() {
            if (!$mol_wire_fiber.warm) {
                return this.result();
            }
            this.promote();
            this.fresh();
            if (this.cache instanceof Error) {
                return $mol_fail_hidden(this.cache);
            }
            if ($mol_promise_like(this.cache)) {
                return $mol_fail_hidden(this.cache);
            }
            return this.cache;
        }
        /**
         * Asynchronous execution.
         * It's SuspenseAPI consumer. So SuspenseAPI providers can be called inside.
         */
        async async_raw() {
            while (true) {
                this.fresh();
                if (this.cache instanceof Error) {
                    $mol_fail_hidden(this.cache);
                }
                if (!$mol_promise_like(this.cache))
                    return this.cache;
                await Promise.race([this.cache, this.step()]);
                if (!$mol_promise_like(this.cache))
                    return this.cache;
                if (this.cursor === $mol_wire_cursor.final) {
                    // never ends on destructed fiber
                    await new Promise(() => { });
                }
            }
        }
        async() {
            const promise = this.async_raw();
            if (!promise.destructor)
                promise.destructor = () => this.destructor();
            return promise;
        }
        step() {
            return new Promise(done => {
                const sub = new $mol_wire_pub_sub;
                const prev = sub.track_on();
                sub.track_next(this);
                sub.track_off(prev);
                sub.absorb = () => {
                    done(null);
                    setTimeout(() => sub.destructor());
                };
            });
        }
        destructor() {
            super.destructor();
            $mol_wire_fiber.planning.delete(this);
            if (!$mol_owning_check(this, this.cache))
                return;
            try {
                this.cache.destructor();
            }
            catch (result) {
                if ($mol_promise_like(result)) {
                    const error = new Error(`Promise in ${this}.destructor()`);
                    Object.defineProperty(result, 'stack', { get: () => error.stack });
                }
                $mol_fail_hidden(result);
            }
        }
    }
    $.$mol_wire_fiber = $mol_wire_fiber;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_compare_deep_cache = new WeakMap();
    /**
     * Deeply compares two values. Returns true if equal.
     * Define `Symbol.toPrimitive` to customize.
     */
    function $mol_compare_deep(left, right) {
        if (Object.is(left, right))
            return true;
        if (left === null)
            return false;
        if (right === null)
            return false;
        if (typeof left !== 'object')
            return false;
        if (typeof right !== 'object')
            return false;
        const left_proto = Reflect.getPrototypeOf(left);
        const right_proto = Reflect.getPrototypeOf(right);
        if (left_proto !== right_proto)
            return false;
        if (left instanceof Boolean)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof Number)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof String)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof Date)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof RegExp)
            return left.source === right.source && left.flags === right.flags;
        if (left instanceof Error)
            return left.message === right.message && $mol_compare_deep(left.stack, right.stack);
        let left_cache = $.$mol_compare_deep_cache.get(left);
        if (left_cache) {
            const right_cache = left_cache.get(right);
            if (typeof right_cache === 'boolean')
                return right_cache;
        }
        else {
            left_cache = new WeakMap();
            $.$mol_compare_deep_cache.set(left, left_cache);
        }
        left_cache.set(right, true);
        let result;
        try {
            if (!left_proto)
                result = compare_pojo(left, right);
            else if (!Reflect.getPrototypeOf(left_proto))
                result = compare_pojo(left, right);
            else if (Symbol.toPrimitive in left)
                result = compare_primitive(left, right);
            else if (Array.isArray(left))
                result = compare_array(left, right);
            else if (left instanceof Set)
                result = compare_set(left, right);
            else if (left instanceof Map)
                result = compare_map(left, right);
            else if (ArrayBuffer.isView(left))
                result = compare_buffer(left, right);
            else if (Symbol.iterator in left)
                result = compare_iterator(left[Symbol.iterator](), right[Symbol.iterator]());
            else
                result = false;
        }
        finally {
            left_cache.set(right, result);
        }
        return result;
    }
    $.$mol_compare_deep = $mol_compare_deep;
    function compare_array(left, right) {
        const len = left.length;
        if (len !== right.length)
            return false;
        for (let i = 0; i < len; ++i) {
            if (!$mol_compare_deep(left[i], right[i]))
                return false;
        }
        return true;
    }
    function compare_buffer(left, right) {
        const len = left.byteLength;
        if (len !== right.byteLength)
            return false;
        if (left instanceof DataView)
            return compare_buffer(new Uint8Array(left.buffer, left.byteOffset, left.byteLength), new Uint8Array(right.buffer, right.byteOffset, right.byteLength));
        for (let i = 0; i < len; ++i) {
            if (left[i] !== right[i])
                return false;
        }
        return true;
    }
    function compare_iterator(left, right) {
        while (true) {
            const left_next = left.next();
            const right_next = right.next();
            if (left_next.done !== right_next.done)
                return false;
            if (left_next.done)
                break;
            if (!$mol_compare_deep(left_next.value, right_next.value))
                return false;
        }
        return true;
    }
    function compare_set(left, right) {
        if (left.size !== right.size)
            return false;
        return compare_iterator(left.values(), right.values());
    }
    function compare_map(left, right) {
        if (left.size !== right.size)
            return false;
        return compare_iterator(left.keys(), right.keys())
            && compare_iterator(left.values(), right.values());
    }
    function compare_pojo(left, right) {
        const left_keys = Object.getOwnPropertyNames(left);
        const right_keys = Object.getOwnPropertyNames(right);
        if (!compare_array(left_keys, right_keys))
            return false;
        for (let key of left_keys) {
            if (!$mol_compare_deep(left[key], right[key]))
                return false;
        }
        const left_syms = Object.getOwnPropertySymbols(left);
        const right_syms = Object.getOwnPropertySymbols(right);
        if (!compare_array(left_syms, right_syms))
            return false;
        for (let key of left_syms) {
            if (!$mol_compare_deep(left[key], right[key]))
                return false;
        }
        return true;
    }
    function compare_primitive(left, right) {
        return Object.is(left[Symbol.toPrimitive]('default'), right[Symbol.toPrimitive]('default'));
    }
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Log begin of collapsed group only when some logged inside, returns func to close group */
    function $mol_log3_area_lazy(event) {
        const self = this.$;
        const stack = self.$mol_log3_stack;
        const deep = stack.length;
        let logged = false;
        stack.push(() => {
            logged = true;
            self.$mol_log3_area.call(self, event);
        });
        return () => {
            if (logged)
                self.console.groupEnd();
            if (stack.length > deep)
                stack.length = deep;
        };
    }
    $.$mol_log3_area_lazy = $mol_log3_area_lazy;
    $.$mol_log3_stack = [];
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Position in any resource. */
    class $mol_span extends $mol_object2 {
        uri;
        source;
        row;
        col;
        length;
        constructor(uri, source, row, col, length) {
            super();
            this.uri = uri;
            this.source = source;
            this.row = row;
            this.col = col;
            this.length = length;
            this[Symbol.toStringTag] = this.uri + ('#' + this.row + ':' + this.col + '/' + this.length);
        }
        /** Span for begin of unknown resource */
        static unknown = $mol_span.begin('?');
        /** Makes new span for begin of resource. */
        static begin(uri, source = '') {
            return new $mol_span(uri, source, 1, 1, 0);
        }
        /** Makes new span for end of resource. */
        static end(uri, source) {
            return new $mol_span(uri, source, 1, source.length + 1, 0);
        }
        /** Makes new span for entire resource. */
        static entire(uri, source) {
            return new $mol_span(uri, source, 1, 1, source.length);
        }
        toString() {
            return this[Symbol.toStringTag];
        }
        toJSON() {
            return {
                uri: this.uri,
                row: this.row,
                col: this.col,
                length: this.length
            };
        }
        /** Makes new error for this span. */
        error(message, Class = Error) {
            return new Class(`${message} (${this})`);
        }
        /** Makes new span for same uri. */
        span(row, col, length) {
            return new $mol_span(this.uri, this.source, row, col, length);
        }
        /** Makes new span after end of this. */
        after(length = 0) {
            return new $mol_span(this.uri, this.source, this.row, this.col + this.length, length);
        }
        /** Makes new span between begin and end. */
        slice(begin, end = -1) {
            let len = this.length;
            if (begin < 0)
                begin += len;
            if (end < 0)
                end += len;
            if (begin < 0 || begin > len)
                this.$.$mol_fail(this.error(`Begin value '${begin}' out of range`, RangeError));
            if (end < 0 || end > len)
                this.$.$mol_fail(this.error(`End value '${end}' out of range`, RangeError));
            if (end < begin)
                this.$.$mol_fail(this.error(`End value '${end}' can't be less than begin value`, RangeError));
            return this.span(this.row, this.col + begin, end - begin);
        }
    }
    $.$mol_span = $mol_span;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Serializes tree to string in tree format. */
    function $mol_tree2_to_string(tree) {
        let output = [];
        function dump(tree, prefix = '') {
            if (tree.type.length) {
                if (!prefix.length) {
                    prefix = "\t";
                }
                output.push(tree.type);
                if (tree.kids.length == 1) {
                    output.push(' ');
                    dump(tree.kids[0], prefix);
                    return;
                }
                output.push("\n");
            }
            else if (tree.value.length || prefix.length) {
                output.push("\\" + tree.value + "\n");
            }
            for (const kid of tree.kids) {
                output.push(prefix);
                dump(kid, prefix + "\t");
            }
        }
        dump(tree);
        return output.join('');
    }
    $.$mol_tree2_to_string = $mol_tree2_to_string;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_maybe(value) {
        return (value == null) ? [] : [value];
    }
    $.$mol_maybe = $mol_maybe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Abstract Syntax Tree with human readable serialization.
     * Avoid direct instantiation. Use static factories instead.
     * @see https://github.com/nin-jin/tree.d
     */
    class $mol_tree2 extends Object {
        type;
        value;
        kids;
        span;
        constructor(
        /** Type of structural node, `value` should be empty */
        type, 
        /** Content of data node, `type` should be empty */
        value, 
        /** Child nodes */
        kids, 
        /** Position in most far source resource */
        span) {
            super();
            this.type = type;
            this.value = value;
            this.kids = kids;
            this.span = span;
            this[Symbol.toStringTag] = type || '\\' + value;
        }
        /** Makes collection node. */
        static list(kids, span = $mol_span.unknown) {
            return new $mol_tree2('', '', kids, span);
        }
        /** Makes new derived collection node. */
        list(kids) {
            return $mol_tree2.list(kids, this.span);
        }
        /** Makes data node for any string. */
        static data(value, kids = [], span = $mol_span.unknown) {
            const chunks = value.split('\n');
            if (chunks.length > 1) {
                let kid_span = span.span(span.row, span.col, 0);
                const data = chunks.map(chunk => {
                    kid_span = kid_span.after(chunk.length);
                    return new $mol_tree2('', chunk, [], kid_span);
                });
                kids = [...data, ...kids];
                value = '';
            }
            return new $mol_tree2('', value, kids, span);
        }
        /** Makes new derived data node. */
        data(value, kids = []) {
            return $mol_tree2.data(value, kids, this.span);
        }
        /** Makes struct node. */
        static struct(type, kids = [], span = $mol_span.unknown) {
            if (/[ \n\t\\]/.test(type)) {
                $$.$mol_fail(span.error(`Wrong type ${JSON.stringify(type)}`));
            }
            return new $mol_tree2(type, '', kids, span);
        }
        /** Makes new derived structural node. */
        struct(type, kids = []) {
            return $mol_tree2.struct(type, kids, this.span);
        }
        /** Makes new derived node with different kids id defined. */
        clone(kids, span = this.span) {
            return new $mol_tree2(this.type, this.value, kids, span);
        }
        /** Returns multiline text content. */
        text() {
            var values = [];
            for (var kid of this.kids) {
                if (kid.type)
                    continue;
                values.push(kid.value);
            }
            return this.value + values.join('\n');
        }
        /** Parses tree format. */
        /** @deprecated Use $mol_tree2_from_string */
        static fromString(str, uri = 'unknown') {
            return $$.$mol_tree2_from_string(str, uri);
        }
        /** Serializes to tree format. */
        toString() {
            return $$.$mol_tree2_to_string(this);
        }
        /** Makes new tree with node overrided by path. */
        insert(value, ...path) {
            return this.update($mol_maybe(value), ...path)[0];
        }
        /** Makes new tree with node overrided by path. */
        update(value, ...path) {
            if (path.length === 0)
                return value;
            const type = path[0];
            if (typeof type === 'string') {
                let replaced = false;
                const sub = this.kids.flatMap((item, index) => {
                    if (item.type !== type)
                        return item;
                    replaced = true;
                    return item.update(value, ...path.slice(1));
                }).filter(Boolean);
                if (!replaced && value) {
                    sub.push(...this.struct(type, []).update(value, ...path.slice(1)));
                }
                return [this.clone(sub)];
            }
            else if (typeof type === 'number') {
                const ins = (this.kids[type] || this.list([]))
                    .update(value, ...path.slice(1));
                return [this.clone([
                        ...this.kids.slice(0, type),
                        ...ins,
                        ...this.kids.slice(type + 1),
                    ])];
            }
            else {
                const kids = ((this.kids.length === 0) ? [this.list([])] : this.kids)
                    .flatMap(item => item.update(value, ...path.slice(1)));
                return [this.clone(kids)];
            }
        }
        /** Query nodes by path. */
        select(...path) {
            let next = [this];
            for (const type of path) {
                if (!next.length)
                    break;
                const prev = next;
                next = [];
                for (var item of prev) {
                    switch (typeof (type)) {
                        case 'string':
                            for (var child of item.kids) {
                                if (child.type == type) {
                                    next.push(child);
                                }
                            }
                            break;
                        case 'number':
                            if (type < item.kids.length)
                                next.push(item.kids[type]);
                            break;
                        default: next.push(...item.kids);
                    }
                }
            }
            return this.list(next);
        }
        /** Filter kids by path or value. */
        filter(path, value) {
            const sub = this.kids.filter(item => {
                var found = item.select(...path);
                if (value === undefined) {
                    return Boolean(found.kids.length);
                }
                else {
                    return found.kids.some(child => child.value == value);
                }
            });
            return this.clone(sub);
        }
        hack_self(belt, context = {}) {
            let handle = belt[this.type] || belt[''];
            if (!handle || handle === Object.prototype[this.type]) {
                handle = (input, belt, context) => [
                    input.clone(input.hack(belt, context), context.span)
                ];
            }
            try {
                return handle(this, belt, context);
            }
            catch (error) {
                error.message += `\n${this.clone([])}${this.span}`;
                $mol_fail_hidden(error);
            }
        }
        /** Transform tree through context with transformers */
        hack(belt, context = {}) {
            return [].concat(...this.kids.map(child => child.hack_self(belt, context)));
        }
        /** Makes Error with node coordinates. */
        error(message, Class = Error) {
            return this.span.error(`${message}\n${this.clone([])}`, Class);
        }
    }
    $.$mol_tree2 = $mol_tree2;
    class $mol_tree2_empty extends $mol_tree2 {
        constructor() {
            super('', '', [], $mol_span.unknown);
        }
    }
    $.$mol_tree2_empty = $mol_tree2_empty;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Syntax error with cordinates and source line snippet. */
    class $mol_error_syntax extends SyntaxError {
        reason;
        line;
        span;
        constructor(reason, line, span) {
            super(`${reason}\n${span}\n${line.substring(0, span.col - 1).replace(/\S/g, ' ')}${''.padEnd(span.length, '!')}\n${line}`);
            this.reason = reason;
            this.line = line;
            this.span = span;
        }
    }
    $.$mol_error_syntax = $mol_error_syntax;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Parses tree format from string. */
    function $mol_tree2_from_string(str, uri = '?') {
        const span = $mol_span.entire(uri, str);
        var root = $mol_tree2.list([], span);
        var stack = [root];
        var pos = 0, row = 0, min_indent = 0;
        while (str.length > pos) {
            var indent = 0;
            var line_start = pos;
            row++;
            // read indent
            while (str.length > pos && str[pos] == '\t') {
                indent++;
                pos++;
            }
            if (!root.kids.length) {
                min_indent = indent;
            }
            indent -= min_indent;
            // invalid tab size
            if (indent < 0 || indent >= stack.length) {
                const sp = span.span(row, 1, pos - line_start);
                // skip error line
                while (str.length > pos && str[pos] != '\n') {
                    pos++;
                }
                if (indent < 0) {
                    if (str.length > pos) {
                        this.$mol_fail(new this.$mol_error_syntax(`Too few tabs`, str.substring(line_start, pos), sp));
                    }
                }
                else {
                    this.$mol_fail(new this.$mol_error_syntax(`Too many tabs`, str.substring(line_start, pos), sp));
                }
            }
            stack.length = indent + 1;
            var parent = stack[indent];
            // parse types
            while (str.length > pos && str[pos] != '\\' && str[pos] != '\n') {
                // type can not contain space and tab
                var error_start = pos;
                while (str.length > pos && (str[pos] == ' ' || str[pos] == '\t')) {
                    pos++;
                }
                if (pos > error_start) {
                    let line_end = str.indexOf('\n', pos);
                    if (line_end === -1)
                        line_end = str.length;
                    const sp = span.span(row, error_start - line_start + 1, pos - error_start);
                    this.$mol_fail(new this.$mol_error_syntax(`Wrong nodes separator`, str.substring(line_start, line_end), sp));
                }
                // read type
                var type_start = pos;
                while (str.length > pos &&
                    str[pos] != '\\' &&
                    str[pos] != ' ' &&
                    str[pos] != '\t' &&
                    str[pos] != '\n') {
                    pos++;
                }
                if (pos > type_start) {
                    let next = new $mol_tree2(str.slice(type_start, pos), '', [], span.span(row, type_start - line_start + 1, pos - type_start));
                    const parent_kids = parent.kids;
                    parent_kids.push(next);
                    parent = next;
                }
                // read one space if exists
                if (str.length > pos && str[pos] == ' ') {
                    pos++;
                }
            }
            // read data
            if (str.length > pos && str[pos] == '\\') {
                var data_start = pos;
                while (str.length > pos && str[pos] != '\n') {
                    pos++;
                }
                let next = new $mol_tree2('', str.slice(data_start + 1, pos), [], span.span(row, data_start - line_start + 2, pos - data_start - 1));
                const parent_kids = parent.kids;
                parent_kids.push(next);
                parent = next;
            }
            // now must be end of text
            if (str.length === pos && stack.length > 0) {
                const sp = span.span(row, pos - line_start + 1, 1);
                this.$mol_fail(new this.$mol_error_syntax(`Unexpected EOF, LF required`, str.substring(line_start, str.length), sp));
            }
            stack.push(parent);
            pos++;
        }
        return root;
    }
    $.$mol_tree2_from_string = $mol_tree2_from_string;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_array_chunks(array, rule) {
        const br = typeof rule === 'number' ? (_, i) => i % rule === 0 : rule;
        let chunk = [];
        const chunks = [];
        for (let i = 0; i < array.length; ++i) {
            const item = array[i];
            if (br(item, i)) {
                if (chunk.length)
                    chunks.push(chunk);
                chunk = [];
            }
            chunk.push(item);
        }
        if (chunk.length)
            chunks.push(chunk);
        return chunks;
    }
    $.$mol_array_chunks = $mol_array_chunks;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_tree2_from_json(json, span = $mol_span.unknown) {
        if (typeof json === 'boolean' || typeof json === 'number' || json === null) {
            return new $mol_tree2(String(json), '', [], span);
        }
        if (typeof json === 'string') {
            return $mol_tree2.data(json, [], span);
        }
        if (typeof json.toJSON === 'function') {
            return $mol_tree2_from_json(json.toJSON());
        }
        if (Array.isArray(json)) {
            const sub = json.map(json => $mol_tree2_from_json(json, span));
            return new $mol_tree2('/', '', sub, span);
        }
        if (ArrayBuffer.isView(json)) {
            const buf = new Uint8Array(json.buffer, json.byteOffset, json.byteLength);
            const codes = [...buf].map(b => b.toString(16).toUpperCase().padStart(2, '0'));
            const str = $mol_array_chunks(codes, 8).map(c => c.join(' ')).join('\n');
            return $mol_tree2.data(str, [], span);
        }
        if (json instanceof Date) {
            return new $mol_tree2('', json.toISOString(), [], span);
        }
        if (json.toString !== Object.prototype.toString) {
            return $mol_tree2.data(json.toString(), [], span);
        }
        if (json instanceof Error) {
            const { name, message, stack } = json;
            json = { ...json, name, message, stack };
        }
        const sub = [];
        for (var key in json) {
            const val = json[key];
            if (val === undefined)
                continue;
            const subsub = $mol_tree2_from_json(val, span);
            if (/^[^\n\t\\ ]+$/.test(key)) {
                sub.push(new $mol_tree2(key, '', [subsub], span));
            }
            else {
                sub.push($mol_tree2.data(key, [subsub], span));
            }
        }
        return new $mol_tree2('*', '', sub, span);
    }
    $.$mol_tree2_from_json = $mol_tree2_from_json;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Module for working with terminal. Text coloring when output in terminal */
    class $mol_term_color {
        static reset = this.ansi(0, 0);
        static bold = this.ansi(1, 22);
        static italic = this.ansi(3, 23);
        static underline = this.ansi(4, 24);
        static inverse = this.ansi(7, 27);
        static hidden = this.ansi(8, 28);
        static strike = this.ansi(9, 29);
        static gray = this.ansi(90, 39);
        static red = this.ansi(91, 39);
        static green = this.ansi(92, 39);
        static yellow = this.ansi(93, 39);
        static blue = this.ansi(94, 39);
        static magenta = this.ansi(95, 39);
        static cyan = this.ansi(96, 39);
        static Gray = (str) => this.inverse(this.gray(str));
        static Red = (str) => this.inverse(this.red(str));
        static Green = (str) => this.inverse(this.green(str));
        static Yellow = (str) => this.inverse(this.yellow(str));
        static Blue = (str) => this.inverse(this.blue(str));
        static Magenta = (str) => this.inverse(this.magenta(str));
        static Cyan = (str) => this.inverse(this.cyan(str));
        static ansi(open, close) {
            if (typeof process === 'undefined')
                return String;
            if (!process.stdout.isTTY)
                return String;
            const prefix = `\x1b[${open}m`;
            const postfix = `\x1b[${close}m`;
            const suffix_regexp = new RegExp(postfix.replace('[', '\\['), 'g');
            return function colorer(str) {
                str = String(str);
                if (str === '')
                    return str;
                const suffix = str.replace(suffix_regexp, prefix);
                return prefix + suffix + postfix;
            };
        }
    }
    $.$mol_term_color = $mol_term_color;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_log3_node_make(level, output, type, color) {
        return function $mol_log3_logger(event) {
            if (!event.time)
                event = { ...event, time: new Date().toISOString() };
            let tree = this.$mol_tree2_from_json(event);
            tree = tree.struct(type, tree.kids);
            let str = color(tree.toString());
            this.console[level](str);
            const self = this;
            return () => self.console.groupEnd();
        };
    }
    $.$mol_log3_node_make = $mol_log3_node_make;
    $.$mol_log3_come = $mol_log3_node_make('info', 'stdout', 'come', $mol_term_color.blue);
    $.$mol_log3_done = $mol_log3_node_make('info', 'stdout', 'done', $mol_term_color.green);
    $.$mol_log3_fail = $mol_log3_node_make('error', 'stderr', 'fail', $mol_term_color.red);
    $.$mol_log3_warn = $mol_log3_node_make('warn', 'stderr', 'warn', $mol_term_color.yellow);
    $.$mol_log3_rise = $mol_log3_node_make('log', 'stdout', 'rise', $mol_term_color.magenta);
    $.$mol_log3_area = $mol_log3_node_make('log', 'stdout', 'area', $mol_term_color.cyan);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** One-shot fiber */
    class $mol_wire_task extends $mol_wire_fiber {
        static getter(task) {
            return function $mol_wire_task_get(host, args) {
                const sub = $mol_wire_auto();
                const existen = sub?.track_next();
                let cause = '';
                reuse: if (existen) {
                    if (!existen.temp)
                        break reuse;
                    if (existen.host !== host) {
                        cause = 'host';
                        break reuse;
                    }
                    if (existen.task !== task) {
                        cause = 'task';
                        break reuse;
                    }
                    if (!$mol_compare_deep(existen.args, args)) {
                        cause = 'args';
                        break reuse;
                    }
                    return existen;
                }
                const key = (host?.[Symbol.toStringTag] ?? host) + ('.' + task.name + '<#>');
                const next = new $mol_wire_task(key, task, host, args);
                // Disabled because non-idempotency is required for try-catch
                if (existen?.temp) {
                    $$.$mol_log3_warn({
                        place: '$mol_wire_task',
                        message: `Different ${cause} on restart`,
                        sub,
                        prev: existen,
                        next,
                        hint: 'Maybe required additional memoization',
                    });
                }
                return next;
            };
        }
        get temp() {
            return true;
        }
        complete() {
            if ($mol_promise_like(this.cache))
                return;
            this.destructor();
        }
        put(next) {
            const prev = this.cache;
            this.cache = next;
            if ($mol_promise_like(next)) {
                this.cursor = $mol_wire_cursor.fresh;
                if (next !== prev)
                    this.emit();
                if ($mol_owning_catch(this, next)) {
                    try {
                        next[Symbol.toStringTag] = this[Symbol.toStringTag];
                    }
                    catch { // Promises throw in strict mode
                        Object.defineProperty(next, Symbol.toStringTag, { value: this[Symbol.toStringTag] });
                    }
                }
                return next;
            }
            this.cursor = $mol_wire_cursor.final;
            if (this.sub_empty)
                this.destructor();
            else if (next !== prev)
                this.emit();
            return next;
        }
        destructor() {
            super.destructor();
            this.cursor = $mol_wire_cursor.final;
        }
    }
    $.$mol_wire_task = $mol_wire_task;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const factories = new WeakMap();
    function factory(val) {
        let make = factories.get(val);
        if (make)
            return make;
        make = $mol_func_name_from((...args) => new val(...args), val);
        factories.set(val, make);
        return make;
    }
    const getters = new WeakMap();
    function get_prop(host, field) {
        let props = getters.get(host);
        let get_val = props?.[field];
        if (get_val)
            return get_val;
        get_val = (next) => {
            if (next !== undefined)
                host[field] = next;
            return host[field];
        };
        Object.defineProperty(get_val, 'name', { value: field });
        if (!props) {
            props = {};
            getters.set(host, props);
        }
        props[field] = get_val;
        return get_val;
    }
    /**
     * Convert asynchronous (promise-based) API to synchronous by wrapping function and method calls in a fiber.
     * @see https://mol.hyoo.ru/#!section=docs/=1fcpsq_1wh0h2
     */
    function $mol_wire_sync(obj) {
        return new Proxy(obj, {
            get(obj, field) {
                let val = obj[field];
                const temp = $mol_wire_task.getter(typeof val === 'function' ? val : get_prop(obj, field));
                if (typeof val !== 'function')
                    return temp(obj, []).sync();
                return function $mol_wire_sync(...args) {
                    const fiber = temp(obj, args);
                    return fiber.sync();
                };
            },
            set(obj, field, next) {
                const temp = $mol_wire_task.getter(get_prop(obj, field));
                temp(obj, [next]).sync();
                return true;
            },
            construct(obj, args) {
                const temp = $mol_wire_task.getter(factory(obj));
                return temp(obj, args).sync();
            },
            apply(obj, self, args) {
                const temp = $mol_wire_task.getter(obj);
                return temp(self, args).sync();
            },
        });
    }
    $.$mol_wire_sync = $mol_wire_sync;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_run_error extends $mol_error_mix {
    }
    $.$mol_run_error = $mol_run_error;
    $.$mol_run_spawn = (...args) => $node['child_process'].spawn(...args);
    $.$mol_run_spawn_sync = (...args) => $node['child_process'].spawnSync(...args);
    class $mol_run extends $mol_object {
        static async_enabled() {
            return Boolean(this.$.$mol_env()['MOL_RUN_ASYNC']);
        }
        static spawn(options) {
            const sync = !this.async_enabled() || !Boolean($mol_wire_auto());
            const env = options.env ?? this.$.$mol_env();
            return $mol_wire_sync(this).spawn_async({ ...options, sync, env });
        }
        static spawn_async({ dir, sync, timeout, command, env }) {
            const args_raw = typeof command === 'string' ? command.split(' ') : command;
            const [app, ...args] = args_raw;
            const opts = { shell: true, cwd: dir, env };
            const log_object = {
                place: `${this}.spawn()`,
                message: 'Run',
                command: args_raw.join(' '),
                dir: $node.path.relative('', dir),
            };
            if (sync) {
                this.$.$mol_log3_come({
                    hint: 'Run inside fiber',
                    ...log_object
                });
                let error;
                let res;
                try {
                    res = this.$.$mol_run_spawn_sync(app, args, opts);
                    error = res.error;
                }
                catch (err) {
                    error = err;
                }
                if (!res || error || res.status) {
                    throw new $mol_run_error(this.error_message(res), { ...log_object, status: res?.status, signal: res?.signal }, ...(error ? [error] : []));
                }
                return res;
            }
            let sub;
            try {
                sub = this.$.$mol_run_spawn(app, args, {
                    ...opts,
                    stdio: ['pipe', 'inherit', 'inherit'],
                });
            }
            catch (error) {
                throw new $mol_run_error(this.error_message(undefined), log_object, error);
            }
            const pid = sub.pid ?? 0;
            this.$.$mol_log3_come({
                ...log_object,
                pid,
            });
            let timeout_kill = false;
            let timer;
            const std_data = [];
            const error_data = [];
            const add = (std_chunk, error_chunk) => {
                if (std_chunk)
                    std_data.push(std_chunk);
                if (error_chunk)
                    error_data.push(error_chunk);
                if (!timeout)
                    return;
                clearTimeout(timer);
                timer = setTimeout(() => {
                    const signal = timeout_kill ? 'SIGKILL' : 'SIGTERM';
                    timeout_kill = true;
                    add();
                    sub.kill(signal);
                }, timeout);
            };
            add();
            sub.stdout?.on('data', data => add(data));
            sub.stderr?.on('data', data => add(undefined, data));
            const result_promise = new Promise((done, fail) => {
                const close = (error, status = null, signal = null) => {
                    if (!timer && timeout)
                        return;
                    clearTimeout(timer);
                    timer = undefined;
                    const res = {
                        pid,
                        signal,
                        get stdout() { return Buffer.concat(std_data); },
                        get stderr() { return Buffer.concat(error_data); }
                    };
                    if (error || status || timeout_kill)
                        return fail(new $mol_run_error(this.error_message(res) + (timeout_kill ? ', timeout' : ''), { ...log_object, pid, status, signal, timeout_kill }, ...error ? [error] : []));
                    this.$.$mol_log3_done({
                        ...log_object,
                        pid,
                    });
                    done(res);
                };
                sub.on('disconnect', () => close(new Error('Disconnected')));
                sub.on('error', err => close(err));
                sub.on('exit', (status, signal) => close(null, status, signal));
            });
            return Object.assign(result_promise, { destructor: () => {
                    clearTimeout(timer);
                    sub.kill('SIGKILL');
                } });
        }
        static error_message(res) {
            return res?.stderr.toString() || res?.stdout.toString() || 'Run error';
        }
    }
    $.$mol_run = $mol_run;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_dom_context = new $node.jsdom.JSDOM('', { url: `http://${process.env.DOMAIN || 'localhost'}/` }).window;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_dom = $mol_dom_context;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_style_attach(id, text) {
        const doc = $mol_dom_context.document;
        if (!doc)
            return null;
        const elid = `$mol_style_attach:${id}`;
        let el = doc.getElementById(elid);
        if (!el) {
            el = doc.createElement('style');
            el.id = elid;
            doc.head.appendChild(el);
        }
        if (el.innerHTML != text)
            el.innerHTML = text;
        return el;
    }
    $.$mol_style_attach = $mol_style_attach;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_promise extends Promise {
        done;
        fail;
        constructor(executor) {
            let done;
            let fail;
            super((d, f) => {
                done = d;
                fail = f;
                executor?.(d, f);
            });
            this.done = done;
            this.fail = fail;
        }
    }
    $.$mol_promise = $mol_promise;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_promise_blocker extends $mol_promise {
        static [Symbol.toStringTag] = '$mol_promise_blocker';
    }
    $.$mol_promise_blocker = $mol_promise_blocker;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_decor {
        value;
        constructor(value) {
            this.value = value;
        }
        prefix() { return ''; }
        valueOf() { return this.value; }
        postfix() { return ''; }
        toString() {
            return `${this.prefix()}${this.valueOf()}${this.postfix()}`;
        }
    }
    $.$mol_decor = $mol_decor;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * CSS Units
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    class $mol_style_unit extends $mol_decor {
        literal;
        constructor(value, literal) {
            super(value);
            this.literal = literal;
        }
        postfix() {
            return this.literal;
        }
        static per(value) { return `${value}%`; }
        static px(value) { return `${value}px`; }
        static mm(value) { return `${value}mm`; }
        static cm(value) { return `${value}cm`; }
        static Q(value) { return `${value}Q`; }
        static in(value) { return `${value}in`; }
        static pc(value) { return `${value}pc`; }
        static pt(value) { return `${value}pt`; }
        static cap(value) { return `${value}cap`; }
        static ch(value) { return `${value}ch`; }
        static em(value) { return `${value}em`; }
        static rem(value) { return `${value}rem`; }
        static ex(value) { return `${value}ex`; }
        static ic(value) { return `${value}ic`; }
        static lh(value) { return `${value}lh`; }
        static rlh(value) { return `${value}rlh`; }
        static vh(value) { return `${value}vh`; }
        static vw(value) { return `${value}vw`; }
        static vi(value) { return `${value}vi`; }
        static vb(value) { return `${value}vb`; }
        static vmin(value) { return `${value}vmin`; }
        static vmax(value) { return `${value}vmax`; }
        static deg(value) { return `${value}deg`; }
        static rad(value) { return `${value}rad`; }
        static grad(value) { return `${value}grad`; }
        static turn(value) { return `${value}turn`; }
        static s(value) { return `${value}s`; }
        static ms(value) { return `${value}ms`; }
    }
    $.$mol_style_unit = $mol_style_unit;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const { per } = $mol_style_unit;
    /**
     * CSS Functions
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    class $mol_style_func extends $mol_decor {
        name;
        constructor(name, value) {
            super(value);
            this.name = name;
        }
        prefix() { return this.name + '('; }
        postfix() { return ')'; }
        static linear_gradient(value) {
            return new $mol_style_func('linear-gradient', value);
        }
        static radial_gradient(value) {
            return new $mol_style_func('radial-gradient', value);
        }
        static calc(value) {
            return new $mol_style_func('calc', value);
        }
        static vary(name, defaultValue) {
            return new $mol_style_func('var', defaultValue ? [name, defaultValue] : name);
        }
        static url(href) {
            return new $mol_style_func('url', JSON.stringify(href));
        }
        static hsla(hue, saturation, lightness, alpha) {
            return new $mol_style_func('hsla', [hue, per(saturation), per(lightness), alpha]);
        }
        static clamp(min, mid, max) {
            return new $mol_style_func('clamp', [min, mid, max]);
        }
        static rgba(red, green, blue, alpha) {
            return new $mol_style_func('rgba', [red, green, blue, alpha]);
        }
        static scale(zoom) {
            return new $mol_style_func('scale', [zoom]);
        }
        static linear(...breakpoints) {
            return new $mol_style_func("linear", breakpoints.map((e) => Array.isArray(e)
                ? String(e[0]) +
                    " " +
                    (typeof e[1] === "number" ? e[1] + "%" : e[1].toString())
                : String(e)));
        }
        static cubic_bezier(x1, y1, x2, y2) {
            return new $mol_style_func('cubic-bezier', [x1, y1, x2, y2]);
        }
        static steps(value, step_position) {
            return new $mol_style_func('steps', [value, step_position]);
        }
        static blur(value) {
            return new $mol_style_func('blur', value ?? "");
        }
        static brightness(value) {
            return new $mol_style_func('brightness', value ?? "");
        }
        static contrast(value) {
            return new $mol_style_func('contrast', value ?? "");
        }
        static drop_shadow(color, x_offset, y_offset, blur_radius) {
            return new $mol_style_func("drop-shadow", blur_radius
                ? [color, x_offset, y_offset, blur_radius]
                : [color, x_offset, y_offset]);
        }
        static grayscale(value) {
            return new $mol_style_func('grayscale', value ?? "");
        }
        static hue_rotate(value) {
            return new $mol_style_func('hue-rotate', value ?? "");
        }
        static invert(value) {
            return new $mol_style_func('invert', value ?? "");
        }
        static opacity(value) {
            return new $mol_style_func('opacity', value ?? "");
        }
        static sepia(value) {
            return new $mol_style_func('sepia', value ?? "");
        }
        static saturate(value) {
            return new $mol_style_func('saturate', value ?? "");
        }
    }
    $.$mol_style_func = $mol_style_func;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /** Create record of CSS variables. */
    function $mol_style_prop(prefix, keys) {
        const record = keys.reduce((rec, key) => {
            rec[key] = $mol_style_func.vary(`--${prefix}_${key}`);
            return rec;
        }, {});
        return record;
    }
    $.$mol_style_prop = $mol_style_prop;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Theme css variables
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_textarea_demo
     */
    $.$mol_theme = $mol_style_prop('mol_theme', [
        'back',
        'hover',
        'card',
        'current',
        'special',
        'text',
        'control',
        'shade',
        'line',
        'focus',
        'field',
        'image',
        'spirit',
        'hue',
        'hue_spread',
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/theme/theme.css", ":root {\n\t--mol_theme_hue: 240deg;\n\t--mol_theme_hue_spread: 90deg;\n\tcolor-scheme: dark light;\n}\n\nbody, :where([mol_theme]) {\n\tcolor: var(--mol_theme_text);\n\tfill: var(--mol_theme_text);\n\tbackground-color: var(--mol_theme_back);\n}\n\t\n:root, [mol_theme=\"$mol_theme_dark\"], :where([mol_theme=\"$mol_theme_dark\"]) [mol_theme]  {\n\n\t--mol_theme_luma: -1;\n\t--mol_theme_image: invert(1) hue-rotate( 180deg );\n\t--mol_theme_spirit: hsl( 0deg, 0%, 0%, .75 );\n\n\t--mol_theme_back: hsl( var(--mol_theme_hue), 20%, 10% );\n\t--mol_theme_card: hsl( var(--mol_theme_hue), 50%, 20%, .25 );\n\t--mol_theme_field: hsl( var(--mol_theme_hue), 50%, 8%, .25 );\n\t--mol_theme_hover: hsl( var(--mol_theme_hue), 0%, 50%, .1 );\n\t\n\t--mol_theme_text: hsl( var(--mol_theme_hue), 0%, 80% );\n\t--mol_theme_shade: hsl( var(--mol_theme_hue), 0%, 60%, 1 );\n\t--mol_theme_line: hsl( var(--mol_theme_hue), 0%, 50%, .25 );\n\t--mol_theme_focus: hsl( calc( var(--mol_theme_hue) + 180deg ), 100%, 65% );\n\t\n\t--mol_theme_control: hsl( var(--mol_theme_hue), 60%, 65% );\n\t--mol_theme_current: hsl( calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ), 60%, 65% );\n\t--mol_theme_special: hsl( calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ), 60%, 65% );\n\n} @supports( color: oklch( 0% 0 0deg ) ) {\n:root, [mol_theme=\"$mol_theme_dark\"], :where([mol_theme=\"$mol_theme_dark\"]) [mol_theme]  {\n\t\n\t--mol_theme_back: oklch( 20% .03 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 30% .05 var(--mol_theme_hue) / .25 );\n\t--mol_theme_field: oklch( 15% 0 var(--mol_theme_hue) / .25 );\n\t--mol_theme_hover: oklch( 70% 0 var(--mol_theme_hue) / .1 );\n\t\n\t--mol_theme_text: oklch( 80% 0 var(--mol_theme_hue) );\n\t--mol_theme_shade: oklch( 60% 0 var(--mol_theme_hue) );\n\t--mol_theme_line: oklch( 60% 0 var(--mol_theme_hue) / .25 );\n\t--mol_theme_focus: oklch( 80% .2 calc( var(--mol_theme_hue) + 180deg ) );\n\t\n\t--mol_theme_control: oklch( 70% .1 var(--mol_theme_hue) );\n\t--mol_theme_current: oklch( 70% .2 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_special: oklch( 70% .2 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\n} }\n\n[mol_theme=\"$mol_theme_light\"], :where([mol_theme=\"$mol_theme_light\"]) [mol_theme] {\n\t\n\t--mol_theme_luma: 1;\n\t--mol_theme_image: none;\n\t--mol_theme_spirit: hsl( 0deg, 0%, 100%, .75 );\n\t\n\t--mol_theme_back: hsl( var(--mol_theme_hue), 20%, 92% );\n\t--mol_theme_card: hsl( var(--mol_theme_hue), 50%, 100%, .5 );\n\t--mol_theme_field: hsl( var(--mol_theme_hue), 50%, 100%, .75 );\n\t--mol_theme_hover: hsl( var(--mol_theme_hue), 0%, 50%, .1 );\n\t\n\t--mol_theme_text: hsl( var(--mol_theme_hue), 0%, 0% );\n\t--mol_theme_shade: hsl( var(--mol_theme_hue), 0%, 40%, 1 );\n\t--mol_theme_line: hsl( var(--mol_theme_hue), 0%, 50%, .25 );\n\t--mol_theme_focus: hsl( calc( var(--mol_theme_hue) + 180deg ), 100%, 40% );\n\t\n\t--mol_theme_control: hsl( var(--mol_theme_hue), 80%, 30% );\n\t--mol_theme_current: hsl( calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ), 80%, 30% );\n\t--mol_theme_special: hsl( calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ), 80%, 30% );\n\n} @supports( color: oklch( 0% 0 0deg ) ) {\n[mol_theme=\"$mol_theme_light\"], :where([mol_theme=\"$mol_theme_light\"]) [mol_theme] {\n\t--mol_theme_back: oklch( 92% .01 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 99% .01 var(--mol_theme_hue) / .5 );\n\t--mol_theme_field: oklch( 100% 0 var(--mol_theme_hue) / .5 );\n\t--mol_theme_hover: oklch( 50% 0 var(--mol_theme_hue) / .1 );\n\t\n\t--mol_theme_text: oklch( 20% 0 var(--mol_theme_hue) );\n\t--mol_theme_shade: oklch( 60% 0 var(--mol_theme_hue) );\n\t--mol_theme_line: oklch( 50% 0 var(--mol_theme_hue) / .25 );\n\t--mol_theme_focus: oklch( 60% .2 calc( var(--mol_theme_hue) + 180deg ) );\n\t\n\t--mol_theme_control: oklch( 40% .15 var(--mol_theme_hue) );\n\t--mol_theme_current: oklch( 50% .2 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_special: oklch( 50% .2 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\n} }\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_base\"] {\n\t--mol_theme_back: oklch( 25% .075 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 35% .1 var(--mol_theme_hue) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_base\"] {\n\t--mol_theme_back: oklch( 85% .075 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 98% .03 var(--mol_theme_hue) / .25 );\n}\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_current\"] {\n\t--mol_theme_back: oklch( 25% .05 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 35% .1 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_current\"] {\n\t--mol_theme_back: oklch( 85% .05 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 98% .03 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) / .25 );\n}\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_special\"] {\n\t--mol_theme_back: oklch( 25% .05 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 35% .1 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_special\"] {\n\t--mol_theme_back: oklch( 85% .05 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 98% .03 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) / .25 );\n}\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_accent\"] {\n\t--mol_theme_back: oklch( 35% .1 calc( var(--mol_theme_hue) + 180deg ) );\n\t--mol_theme_card: oklch( 45% .15 calc( var(--mol_theme_hue) + 180deg ) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_accent\"] {\n\t--mol_theme_back: oklch( 83% .1 calc( var(--mol_theme_hue) + 180deg ) );\n\t--mol_theme_card: oklch( 98% .03 calc( var(--mol_theme_hue) + 180deg ) / .25 );\n}\n\n");
})($ || ($ = {}));

;
"use strict";
// namespace $ {
// 	$mol_style_attach( '$mol_theme_lights', `:root { --mol_theme_back: oklch( ${ $$.$mol_lights() ? 92 : 20 }% .01 var(--mol_theme_hue) ) }` )
// }

;
"use strict";
var $;
(function ($) {
    /**
     * Gap in CSS
     * @see https://page.hyoo.ru/#!=msdb74_bm7nsq
     */
    $.$mol_gap = $mol_style_prop('mol_gap', [
        'page',
        'block',
        'text',
        'emoji',
        'round',
        'space',
        'blur',
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/gap/gap.css", ":root {\n\t--mol_gap_page: 3rem;\n\t--mol_gap_block: .75rem;\n\t--mol_gap_text: .5rem .75rem;\n\t--mol_gap_emoji: .5rem;\n\t--mol_gap_round: .25rem;\n\t--mol_gap_space: .25rem;\n\t--mol_gap_blur: .5rem;\n}\n");
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_children(el, childNodes) {
        const node_set = new Set(childNodes);
        let nextNode = el.firstChild;
        for (let view of childNodes) {
            if (view == null)
                continue;
            if (view instanceof $mol_dom_context.Node) {
                while (true) {
                    if (!nextNode) {
                        el.appendChild(view);
                        break;
                    }
                    if (nextNode == view) {
                        nextNode = nextNode.nextSibling;
                        break;
                    }
                    else {
                        if (node_set.has(nextNode)) {
                            el.insertBefore(view, nextNode);
                            break;
                        }
                        else {
                            const nn = nextNode.nextSibling;
                            el.removeChild(nextNode);
                            nextNode = nn;
                        }
                    }
                }
            }
            else {
                if (nextNode && nextNode.nodeName === '#text') {
                    const str = String(view);
                    if (nextNode.nodeValue !== str)
                        nextNode.nodeValue = str;
                    nextNode = nextNode.nextSibling;
                }
                else {
                    const textNode = $mol_dom_context.document.createTextNode(String(view));
                    el.insertBefore(textNode, nextNode);
                }
            }
        }
        while (nextNode) {
            const currNode = nextNode;
            nextNode = currNode.nextSibling;
            el.removeChild(currNode);
        }
    }
    $.$mol_dom_render_children = $mol_dom_render_children;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $.$mol_jsx_prefix = '';
    $.$mol_jsx_crumbs = '';
    $.$mol_jsx_booked = null;
    $.$mol_jsx_document = {
        getElementById: () => null,
        createElementNS: (space, name) => $mol_dom_context.document.createElementNS(space, name),
        createDocumentFragment: () => $mol_dom_context.document.createDocumentFragment(),
    };
    $.$mol_jsx_frag = '';
    /**
     * JSX adapter that makes DOM tree.
     * Generates global unique ids for every DOM-element by components tree with ids.
     * Ensures all local ids are unique.
     * Can reuse an existing nodes by GUIDs when used inside [`mol_jsx_attach`](https://github.com/hyoo-ru/mam_mol/tree/master/jsx/attach).
     */
    function $mol_jsx(Elem, props, ...childNodes) {
        const id = props && props.id || '';
        const guid = id ? $.$mol_jsx_prefix ? $.$mol_jsx_prefix + '/' + id : id : $.$mol_jsx_prefix;
        const crumbs_self = id ? $.$mol_jsx_crumbs.replace(/(\S+)/g, `$1_${id.replace(/\/.*/i, '')}`) : $.$mol_jsx_crumbs;
        if (Elem && $.$mol_jsx_booked) {
            if ($.$mol_jsx_booked.has(id)) {
                $mol_fail(new Error(`JSX already has tag with id ${JSON.stringify(guid)}`));
            }
            else {
                $.$mol_jsx_booked.add(id);
            }
        }
        let node = guid ? $.$mol_jsx_document.getElementById(guid) : null;
        if ($.$mol_jsx_prefix) {
            const prefix_ext = $.$mol_jsx_prefix;
            const booked_ext = $.$mol_jsx_booked;
            const crumbs_ext = $.$mol_jsx_crumbs;
            for (const field in props) {
                const func = props[field];
                if (typeof func !== 'function')
                    continue;
                const wrapper = function (...args) {
                    const prefix = $.$mol_jsx_prefix;
                    const booked = $.$mol_jsx_booked;
                    const crumbs = $.$mol_jsx_crumbs;
                    try {
                        $.$mol_jsx_prefix = prefix_ext;
                        $.$mol_jsx_booked = booked_ext;
                        $.$mol_jsx_crumbs = crumbs_ext;
                        return func.call(this, ...args);
                    }
                    finally {
                        $.$mol_jsx_prefix = prefix;
                        $.$mol_jsx_booked = booked;
                        $.$mol_jsx_crumbs = crumbs;
                    }
                };
                $mol_func_name_from(wrapper, func);
                props[field] = wrapper;
            }
        }
        if (typeof Elem !== 'string') {
            if ('prototype' in Elem) {
                const view = node && node[String(Elem)] || new Elem;
                Object.assign(view, props);
                view[Symbol.toStringTag] = guid;
                view.childNodes = childNodes;
                if (!view.ownerDocument)
                    view.ownerDocument = $.$mol_jsx_document;
                view.className = (crumbs_self ? crumbs_self + ' ' : '') + (Elem['name'] || Elem);
                node = view.valueOf();
                node[String(Elem)] = view;
                return node;
            }
            else {
                const prefix = $.$mol_jsx_prefix;
                const booked = $.$mol_jsx_booked;
                const crumbs = $.$mol_jsx_crumbs;
                try {
                    $.$mol_jsx_prefix = guid;
                    $.$mol_jsx_booked = new Set;
                    $.$mol_jsx_crumbs = (crumbs_self ? crumbs_self + ' ' : '') + (Elem['name'] || Elem);
                    return Elem(props, ...childNodes);
                }
                finally {
                    $.$mol_jsx_prefix = prefix;
                    $.$mol_jsx_booked = booked;
                    $.$mol_jsx_crumbs = crumbs;
                }
            }
        }
        if (!node) {
            node = Elem
                ? $.$mol_jsx_document.createElementNS(props?.xmlns ?? 'http://www.w3.org/1999/xhtml', Elem)
                : $.$mol_jsx_document.createDocumentFragment();
        }
        $mol_dom_render_children(node, [].concat(...childNodes));
        if (!Elem)
            return node;
        if (guid)
            node.id = guid;
        for (const key in props) {
            if (key === 'id')
                continue;
            if (typeof props[key] === 'string') {
                if (typeof node[key] === 'string')
                    node[key] = props[key];
                node.setAttribute(key, props[key]);
            }
            else if (props[key] &&
                typeof props[key] === 'object' &&
                Reflect.getPrototypeOf(props[key]) === Reflect.getPrototypeOf({})) {
                if (typeof node[key] === 'object') {
                    Object.assign(node[key], props[key]);
                    continue;
                }
            }
            else {
                node[key] = props[key];
            }
        }
        if ($.$mol_jsx_crumbs)
            node.className = (props?.['class'] ? props['class'] + ' ' : '') + crumbs_self;
        return node;
    }
    $.$mol_jsx = $mol_jsx;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_window extends $mol_object {
        static size() {
            return {
                width: 1024,
                height: 768,
            };
        }
    }
    $.$mol_window = $mol_window;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const TypedArray = Object.getPrototypeOf(Uint8Array);
    /** Returns string key for any value. */
    function $mol_key(value) {
        primitives: {
            if (typeof value === 'bigint')
                return value.toString() + 'n';
            if (typeof value === 'symbol')
                return `Symbol(${value.description})`;
            if (!value)
                return JSON.stringify(value); // 0, null, ""
            if (typeof value !== 'object' && typeof value !== 'function')
                return JSON.stringify(value); // boolean, number, string
        }
        caching: {
            let key = $mol_key_store.get(value);
            if (key)
                return key;
        }
        objects: {
            if (value instanceof TypedArray) {
                return `${value[Symbol.toStringTag]}([${[...value].map(v => $mol_key(v))}])`;
            }
            if (Array.isArray(value))
                return `[${value.map(v => $mol_key(v))}]`;
            if (value instanceof RegExp)
                return value.toString();
            if (value instanceof Date)
                return `Date(${value.valueOf()})`;
        }
        structures: {
            const proto = Reflect.getPrototypeOf(value);
            if (!proto || !Reflect.getPrototypeOf(proto)) {
                return `{${Object.entries(value).map(([k, v]) => JSON.stringify(k) + ':' + $mol_key(v))}}`;
            }
        }
        handlers: {
            if ($mol_key_handle in value) {
                return value[$mol_key_handle]();
            }
        }
        containers: {
            const key = JSON.stringify('#' + $mol_guid());
            $mol_key_store.set(value, key);
            return key;
        }
    }
    $.$mol_key = $mol_key;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_timeout extends $mol_object2 {
        delay;
        task;
        id;
        constructor(delay, task) {
            super();
            this.delay = delay;
            this.task = task;
            this.id = setTimeout(task, delay);
        }
        destructor() {
            clearTimeout(this.id);
        }
    }
    $.$mol_after_timeout = $mol_after_timeout;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_frame extends $mol_after_timeout {
        task;
        constructor(task) {
            super(16, task);
            this.task = task;
        }
    }
    $.$mol_after_frame = $mol_after_frame;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Decorates method to fiber to ensure it is executed only once inside other fiber.
     */
    function $mol_wire_method(host, field, descr) {
        if (!descr)
            descr = Reflect.getOwnPropertyDescriptor(host, field);
        const orig = descr?.value ?? host[field];
        const sup = Reflect.getPrototypeOf(host);
        if (typeof sup[field] === 'function') {
            Object.defineProperty(orig, 'name', { value: sup[field].name });
        }
        const temp = $mol_wire_task.getter(orig);
        const value = function (...args) {
            const fiber = temp(this ?? null, args);
            return fiber.sync();
        };
        Object.defineProperty(value, 'name', { value: orig.name + ' ' });
        Object.assign(value, { orig });
        const descr2 = { ...descr, value };
        Reflect.defineProperty(host, field, descr2);
        return descr2;
    }
    $.$mol_wire_method = $mol_wire_method;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /** Long-living fiber. */
    class $mol_wire_atom extends $mol_wire_fiber {
        static solo(host, task) {
            const field = task.name + '()';
            const existen = Object.getOwnPropertyDescriptor(host ?? task, field)?.value;
            if (existen)
                return existen;
            const prefix = host?.[Symbol.toStringTag] ?? (host instanceof Function ? $$.$mol_func_name(host) : host);
            const key = prefix + ('.' + task.name + '<>');
            const fiber = new $mol_wire_atom(key, task, host, []);
            (host ?? task)[field] = fiber;
            return fiber;
        }
        static plex(host, task, key) {
            const field = task.name + '()';
            let dict = Object.getOwnPropertyDescriptor(host ?? task, field)?.value;
            const prefix = host?.[Symbol.toStringTag] ?? (host instanceof Function ? $$.$mol_func_name(host) : host);
            const key_str = $mol_key(key);
            if (dict) {
                const existen = dict.get(key_str);
                if (existen)
                    return existen;
            }
            else {
                dict = (host ?? task)[field] = new Map();
            }
            const id = prefix + ('.' + task.name) + ('<' + key_str.replace(/^"|"$/g, "'") + '>');
            const fiber = new $mol_wire_atom(id, task, host, [key]);
            dict.set(key_str, fiber);
            return fiber;
        }
        static watching = new Set();
        static watcher = null;
        static watch() {
            $mol_wire_atom.watcher = new $mol_after_frame($mol_wire_atom.watch);
            for (const atom of $mol_wire_atom.watching) {
                if (atom.cursor === $mol_wire_cursor.final) {
                    $mol_wire_atom.watching.delete(atom);
                }
                else {
                    atom.cursor = $mol_wire_cursor.stale;
                    atom.fresh();
                }
            }
        }
        watch() {
            if (!$mol_wire_atom.watcher) {
                $mol_wire_atom.watcher = new $mol_after_frame($mol_wire_atom.watch);
            }
            $mol_wire_atom.watching.add(this);
        }
        /**
         * Update atom value through another temp fiber.
         */
        resync(args) {
            // enforce pulling tasks abort
            for (let cursor = this.pub_from; cursor < this.sub_from; cursor += 2) {
                const pub = this.data[cursor];
                if (pub && pub instanceof $mol_wire_task) {
                    pub.destructor();
                }
            }
            return this.put(this.task.call(this.host, ...args));
        }
        once() {
            return this.sync();
        }
        channel() {
            return Object.assign((next) => {
                if (next !== undefined)
                    return this.resync([...this.args, next]);
                if (!$mol_wire_fiber.warm)
                    return this.result();
                if ($mol_wire_auto()?.temp) {
                    return this.once();
                }
                else {
                    return this.sync();
                }
            }, { atom: this });
        }
        destructor() {
            super.destructor();
            if (this.pub_from === 0) {
                ;
                (this.host ?? this.task)[this.field()] = null;
            }
            else {
                const key = $mol_key(this.args[0]);
                const map = (this.host ?? this.task)[this.field()];
                if (!map.has(key))
                    this.$.$mol_log3_warn({
                        place: this,
                        message: 'Absent key on destruction',
                        hint: 'Check for $mol_key(key) is not changed',
                    });
                map.delete(key);
            }
        }
        put(next) {
            const prev = this.cache;
            update: if (next !== prev) {
                try {
                    if ($mol_compare_deep(prev, next))
                        break update;
                }
                catch (error) {
                    $mol_fail_log(error);
                }
                if ($mol_owning_check(this, prev)) {
                    prev.destructor();
                }
                if ($mol_owning_catch(this, next)) {
                    try {
                        next[Symbol.toStringTag] = this[Symbol.toStringTag];
                    }
                    catch { // Promises throw in strict mode
                        Object.defineProperty(next, Symbol.toStringTag, { value: this[Symbol.toStringTag] });
                    }
                }
                if (!this.sub_empty)
                    this.emit();
            }
            this.cache = next;
            this.cursor = $mol_wire_cursor.fresh;
            if ($mol_promise_like(next))
                return next;
            this.complete_pubs();
            return next;
        }
    }
    __decorate([
        $mol_wire_method
    ], $mol_wire_atom.prototype, "resync", null);
    __decorate([
        $mol_wire_method
    ], $mol_wire_atom.prototype, "once", null);
    $.$mol_wire_atom = $mol_wire_atom;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Decorates solo object channel to [mol_wire_atom](../atom/atom.ts). */
    function $mol_wire_solo(host, field, descr) {
        if (!descr)
            descr = Reflect.getOwnPropertyDescriptor(host, field);
        const orig = descr?.value ?? host[field];
        const sup = Reflect.getPrototypeOf(host);
        if (typeof sup[field] === 'function') {
            Object.defineProperty(orig, 'name', { value: sup[field].name });
        }
        const descr2 = {
            ...descr,
            value: function (...args) {
                let atom = $mol_wire_atom.solo(this, orig);
                if ((args.length === 0) || (args[0] === undefined)) {
                    if (!$mol_wire_fiber.warm)
                        return atom.result();
                    if ($mol_wire_auto()?.temp) {
                        return atom.once();
                    }
                    else {
                        return atom.sync();
                    }
                }
                return atom.resync(args);
            }
        };
        Reflect.defineProperty(descr2.value, 'name', { value: orig.name + ' ' });
        Reflect.defineProperty(descr2.value, 'length', { value: orig.length });
        Object.assign(descr2.value, { orig });
        Reflect.defineProperty(host, field, descr2);
        return descr2;
    }
    $.$mol_wire_solo = $mol_wire_solo;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Reactive memoizing multiplexed property decorator. */
    function $mol_wire_plex(host, field, descr) {
        if (!descr)
            descr = Reflect.getOwnPropertyDescriptor(host, field);
        const orig = descr?.value ?? host[field];
        const sup = Reflect.getPrototypeOf(host);
        if (typeof sup[field] === 'function') {
            Object.defineProperty(orig, 'name', { value: sup[field].name });
        }
        const descr2 = {
            ...descr,
            value: function (...args) {
                let atom = $mol_wire_atom.plex(this, orig, args[0]);
                if ((args.length === 1) || (args[1] === undefined)) {
                    if (!$mol_wire_fiber.warm)
                        return atom.result();
                    if ($mol_wire_auto()?.temp) {
                        return atom.once();
                    }
                    else {
                        return atom.sync();
                    }
                }
                return atom.resync(args);
            }
        };
        Reflect.defineProperty(descr2.value, 'name', { value: orig.name + ' ' });
        Reflect.defineProperty(descr2.value, 'length', { value: orig.length });
        Object.assign(descr2.value, { orig });
        Reflect.defineProperty(host, field, descr2);
        return descr2;
    }
    $.$mol_wire_plex = $mol_wire_plex;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Reactive memoizing solo property decorator from [mol_wire](../wire/README.md)
     * @example
     * '@' $mol_mem
     * name(next?: string) {
     * 	return next ?? 'default'
     * }
     * @see https://mol.hyoo.ru/#!section=docs/=qxmh6t_sinbmb
     */
    $.$mol_mem = $mol_wire_solo;
    /**
     * Reactive memoizing multiplexed property decorator [mol_wire](../wire/README.md)
     * @example
     * '@' $mol_mem_key
     * name(id: number, next?: string) {
     *  return next ?? 'default'
     * }
     * @see https://mol.hyoo.ru/#!section=docs/=qxmh6t_sinbmb
     */
    $.$mol_mem_key = $mol_wire_plex;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_guard_defined(value) {
        return value !== null && value !== undefined;
    }
    $.$mol_guard_defined = $mol_guard_defined;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_view_selection extends $mol_object {
        static focused(next, notify) {
            const parents = [];
            let element = next?.[0] ?? $mol_dom.document.activeElement;
            while (element?.shadowRoot) {
                element = element.shadowRoot.activeElement;
            }
            while (element) {
                parents.push(element);
                const parent = element.parentNode;
                if (parent instanceof $mol_dom.ShadowRoot)
                    element = parent.host;
                else
                    element = parent;
            }
            if (!next || notify)
                return parents;
            new $mol_after_tick(() => {
                const element = this.focused()[0];
                if (element)
                    element.focus();
                else
                    $mol_dom.blur();
            });
            return parents;
        }
    }
    __decorate([
        $mol_mem
    ], $mol_view_selection, "focused", null);
    $.$mol_view_selection = $mol_view_selection;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_wrapper extends $mol_object2 {
        static wrap;
        static run(task) {
            return this.func(task)();
        }
        static func(func) {
            return this.wrap(func);
        }
        static get class() {
            return (Class) => {
                const construct = (target, args) => new Class(...args);
                const handler = {
                    construct: this.func(construct)
                };
                handler[Symbol.toStringTag] = Class.name + '#';
                return new Proxy(Class, handler);
            };
        }
        static get method() {
            return (obj, name, descr = Reflect.getOwnPropertyDescriptor(obj, name)) => {
                descr.value = this.func(descr.value);
                return descr;
            };
        }
        static get field() {
            return (obj, name, descr = Reflect.getOwnPropertyDescriptor(obj, name)) => {
                descr.get = descr.set = this.func(descr.get);
                return descr;
            };
        }
    }
    $.$mol_wrapper = $mol_wrapper;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_memo extends $mol_wrapper {
        static wrap(task) {
            const store = new WeakMap();
            const fun = function (next) {
                if (next === undefined && store.has(this ?? fun))
                    return store.get(this ?? fun);
                const val = task.call(this, next) ?? next;
                store.set(this ?? fun, val);
                return val;
            };
            Reflect.defineProperty(fun, 'name', { value: task.name + ' ' });
            return fun;
        }
    }
    $.$mol_memo = $mol_memo;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_qname(name) {
        return name.replace(/\W/g, '').replace(/^(?=\d+)/, '_');
    }
    $.$mol_dom_qname = $mol_dom_qname;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Run code without state changes */
    function $mol_wire_probe(task, def) {
        const warm = $mol_wire_fiber.warm;
        try {
            $mol_wire_fiber.warm = false;
            const res = task();
            if (res === undefined)
                return def;
            return res;
        }
        finally {
            $mol_wire_fiber.warm = warm;
        }
    }
    $.$mol_wire_probe = $mol_wire_probe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Real-time refresh current atom.
     * Don't use if possible. May reduce performance.
     */
    function $mol_wire_watch() {
        const atom = $mol_wire_auto();
        if (atom instanceof $mol_wire_atom) {
            atom.watch();
        }
        else {
            $mol_fail(new Error('Atom is required for watching'));
        }
    }
    $.$mol_wire_watch = $mol_wire_watch;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Returns closure that returns constant value.
     * @example
     * const rnd = $mol_const( Math.random() )
     */
    function $mol_const(value) {
        const getter = (() => value);
        getter['()'] = value;
        getter[Symbol.toStringTag] = value;
        getter[$mol_dev_format_head] = () => $mol_dev_format_span({}, '()=> ', $mol_dev_format_auto(value));
        return getter;
    }
    $.$mol_const = $mol_const;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_attributes(el, attrs) {
        for (let name in attrs) {
            let val = attrs[name];
            if (val === undefined) {
                continue;
            }
            else if (val === null || val === false) {
                if (!el.hasAttribute(name))
                    continue;
                el.removeAttribute(name);
            }
            else {
                const str = String(val);
                if (el.getAttribute(name) === str)
                    continue;
                el.setAttribute(name, str);
            }
        }
    }
    $.$mol_dom_render_attributes = $mol_dom_render_attributes;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_events(el, events, passive = false) {
        for (let name in events) {
            el.addEventListener(name, events[name], { passive });
        }
    }
    $.$mol_dom_render_events = $mol_dom_render_events;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_error_message(error) {
        return String((error instanceof Error ? error.message : null) || error) || 'Unknown';
    }
    $.$mol_error_message = $mol_error_message;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_styles(el, styles) {
        for (let name in styles) {
            let val = styles[name];
            const style = el.style;
            const kebab = (name) => name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
            if (typeof val === 'number') {
                style.setProperty(kebab(name), `${val}px`);
            }
            else {
                style.setProperty(kebab(name), val);
            }
        }
    }
    $.$mol_dom_render_styles = $mol_dom_render_styles;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_fields(el, fields) {
        for (let key in fields) {
            const val = fields[key];
            if (val === undefined)
                continue;
            if (val === el[key])
                continue;
            el[key] = val;
        }
    }
    $.$mol_dom_render_fields = $mol_dom_render_fields;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Convert a pseudo-synchronous (Suspense API) API to an explicit asynchronous one (for integrating with external systems). */
    function $mol_wire_async(obj) {
        let fiber;
        const temp = $mol_wire_task.getter(obj);
        return new Proxy(obj, {
            get(obj, field) {
                const val = obj[field];
                if (typeof val !== 'function')
                    return val;
                let fiber;
                const temp = $mol_wire_task.getter(val);
                return function $mol_wire_async(...args) {
                    fiber?.destructor();
                    fiber = temp(obj, args);
                    return fiber.async();
                };
            },
            apply(obj, self, args) {
                fiber?.destructor();
                fiber = temp(self, args);
                return fiber.async();
            },
        });
    }
    $.$mol_wire_async = $mol_wire_async;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/view/view/view.css", "@view-transition {\n\tnavigation: auto;\n}\n\n[mol_view] {\n\ttransition-property: height, width, min-height, min-width, max-width, max-height, transform, scale, translate, rotate;\n\ttransition-duration: .2s;\n\ttransition-timing-function: ease-out;\n\t-webkit-appearance: none;\n\tbox-sizing: border-box;\n\tdisplay: flex;\n\tflex-shrink: 0;\n\tcontain: style;\n\tscrollbar-color: var(--mol_theme_line) transparent;\n\tscrollbar-width: thin;\n\t/* text-wrap-style: pretty; dont work in textarea */\n\tunicode-bidi: plaintext;\n}\n\n[mol_view]::selection {\n\tbackground: var(--mol_theme_line);\n}\t\n\n[mol_view]::-webkit-scrollbar {\n\twidth: .25rem;\n\theight: .25rem;\n}\n\n[mol_view]::-webkit-scrollbar-corner {\n\tbackground-color: var(--mol_theme_line);\n}\n\n[mol_view]::-webkit-scrollbar-track {\n\tbackground-color: transparent;\n}\n\n[mol_view]::-webkit-scrollbar-thumb {\n\tbackground-color: var(--mol_theme_line);\n\tborder-radius: var(--mol_gap_round);\n}\n\n[mol_view] > * {\n\tword-break: inherit;\n\tunicode-bidi: inherit;\n}\n\n[mol_view_root] {\n\tmargin: 0;\n\tpadding: 0;\n\twidth: 100%;\n\theight: 100%;\n\tbox-sizing: border-box;\n\tfont-family: system-ui, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n\tfont-size: 1rem;\n\tline-height: 1.5rem;\n\t/* background: var(--mol_theme_back);\n\tcolor: var(--mol_theme_text); */\n\tcontain: unset; /** Fixes bg ignoring when applied to body on Chrome */\n\ttab-size: 4;\n\t/*overscroll-behavior: contain; /** Disable navigation gestures **/\n}\n\n@media print {\n\t[mol_view_root] {\n\t\theight: auto;\n\t}\n}\n[mol_view][mol_view_error]:not([mol_view_error=\"Promise\"], [mol_view_error=\"$mol_promise_blocker\"]) {\n\tbackground-image: repeating-linear-gradient(\n\t\t-45deg,\n\t\t#f92323,\n\t\t#f92323 .5rem,\n\t\t#ff3d3d .5rem,\n\t\t#ff3d3d 1.5rem\n\t);\n\tcolor: black;\n\talign-items: center;\n\tjustify-content: center;\n}\n\n@keyframes mol_view_wait {\n\tfrom {\n\t\topacity: .25;\n\t}\n\t20% {\n\t\topacity: .75;\n\t}\n\tto {\n\t\topacity: .25;\n\t}\n}\n\n:where([mol_view][mol_view_error=\"$mol_promise_blocker\"]),\n:where([mol_view][mol_view_error=\"Promise\"]) {\n\tbackground: var(--mol_theme_hover);\n}\n\n[mol_view][mol_view_error=\"Promise\"] {\n\tanimation: mol_view_wait 1s steps(20,end) infinite;\n}\n");
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
var $;
(function ($) {
    function $mol_view_visible_width() {
        return $mol_window.size().width;
    }
    $.$mol_view_visible_width = $mol_view_visible_width;
    function $mol_view_visible_height() {
        return $mol_window.size().height;
    }
    $.$mol_view_visible_height = $mol_view_visible_height;
    function $mol_view_state_key(suffix) {
        return suffix;
    }
    $.$mol_view_state_key = $mol_view_state_key;
    /**
     * The base class for all visual components. It provides the infrastructure for reactive lazy rendering, handling exceptions.
     * @see https://mol.hyoo.ru/#!section=docs/=vv2nig_s5zr0f
     */
    /// Reactive statefull lazy ViewModel
    class $mol_view extends $mol_object {
        static Root(id) {
            return new this;
        }
        static roots() {
            return [...$mol_dom.document.querySelectorAll('[mol_view_root]:not([mol_view_root=""])')].map((node, index) => {
                const name = node.getAttribute('mol_view_root');
                const View = this.$[name];
                if (!View) {
                    $mol_fail_log(new Error(`Autobind unknown view class`, { cause: { name } }));
                    return null;
                }
                const view = View.Root(index);
                view.dom_node(node);
                return view;
            }).filter($mol_guard_defined);
        }
        static auto() {
            const roots = this.roots();
            if (!roots.length)
                return;
            for (const root of roots) {
                try {
                    root.dom_tree();
                }
                catch (error) {
                    $mol_fail_log(error);
                }
            }
            try {
                document.title = roots[0].title();
            }
            catch (error) {
                $mol_fail_log(error);
            }
            descr: try {
                const descr = roots[0].hint();
                if (!descr)
                    break descr;
                const head = $mol_dom.document.head;
                let node = head.querySelector('meta[name="description"]');
                if (node)
                    node.content = descr;
                else
                    head.append($mol_jsx("meta", { name: "description", content: descr }));
            }
            catch (error) {
                $mol_fail_log(error);
            }
        }
        title() {
            return this.toString().match(/.*\.(\w+)/)?.[1] ?? this.toString();
        }
        hint() {
            return '';
        }
        focused(next) {
            let node = this.dom_node();
            const value = $mol_view_selection.focused(next === undefined ? undefined : (next ? [node] : []));
            return value.indexOf(node) !== -1;
        }
        state_key(suffix = '') {
            return this.$.$mol_view_state_key(suffix);
        }
        /// Name of element that created when element not found in DOM
        dom_name() {
            return $mol_dom_qname(this.constructor.toString()) || 'div';
        }
        /// NameSpace of element that created when element not found in DOM
        dom_name_space() { return 'http://www.w3.org/1999/xhtml'; }
        /// Raw child views
        sub() {
            return [];
        }
        /// Visible sub views with defined ambient context
        /// Render all by default
        sub_visible() {
            return this.sub();
        }
        /// Minimal width that used for lazy rendering
        minimal_width() {
            let min = 0;
            try {
                const sub = this.sub();
                if (!sub)
                    return 0;
                sub.forEach(view => {
                    if (view instanceof $mol_view) {
                        min = Math.max(min, view.minimal_width());
                    }
                });
            }
            catch (error) {
                $mol_fail_log(error);
                return 24;
            }
            return min;
        }
        maximal_width() {
            return this.minimal_width();
        }
        /// Minimal height that used for lazy rendering
        minimal_height() {
            let min = 0;
            try {
                for (const view of this.sub() ?? []) {
                    if (view instanceof $mol_view) {
                        min = Math.max(min, view.minimal_height());
                    }
                }
            }
            catch (error) {
                $mol_fail_log(error);
                return 24;
            }
            return min;
        }
        static watchers = new Set();
        view_rect() {
            if ($mol_wire_probe(() => this.view_rect()) === undefined) {
                $mol_wire_watch();
                return null; // don't touch DOM to prevent instant reflow
            }
            else {
                const { width, height, left, right, top, bottom } = this.dom_node().getBoundingClientRect();
                return { width, height, left, right, top, bottom }; // pick to optimize compare
            }
        }
        dom_id() {
            return this.toString().replace(/</g, '(').replace(/>/g, ')').replaceAll(/"/g, "'");
        }
        dom_node_external(next) {
            const node = next ?? $mol_dom_context.document.createElementNS(this.dom_name_space(), this.dom_name());
            const id = this.dom_id();
            node.setAttribute('id', id);
            node.toString = $mol_const('<#' + id + '>');
            return node;
        }
        dom_node(next) {
            // $mol_wire_solid()
            const node = this.dom_node_external(next);
            $mol_dom_render_attributes(node, this.attr_static());
            const events = this.event_async();
            $mol_dom_render_events(node, events);
            return node;
        }
        dom_final() {
            this.render();
            const sub = this.sub_visible();
            if (!sub)
                return;
            for (const el of sub) {
                if (el && typeof el === 'object' && 'dom_final' in el) {
                    el['dom_final']();
                }
            }
            return this.dom_node();
        }
        dom_tree(next) {
            const node = this.dom_node(next);
            render: try {
                $mol_dom_render_attributes(node, { mol_view_error: null });
                try {
                    this.render();
                }
                finally {
                    for (let plugin of this.plugins()) {
                        if (plugin instanceof $mol_plugin) {
                            plugin.dom_tree();
                        }
                    }
                }
            }
            catch (error) {
                $mol_fail_log(error);
                const mol_view_error = $mol_promise_like(error)
                    ? error.constructor[Symbol.toStringTag] ?? 'Promise'
                    : error.name || error.constructor.name;
                $mol_dom_render_attributes(node, { mol_view_error });
                if ($mol_promise_like(error))
                    break render;
                try {
                    ;
                    node.innerText = this.$.$mol_error_message(error).replace(/^|$/mg, '\xA0\xA0');
                }
                catch { }
            }
            try {
                this.auto();
            }
            catch (error) {
                $mol_fail_log(error);
            }
            return node;
        }
        dom_node_actual() {
            const node = this.dom_node();
            const attr = this.attr();
            const style = this.style();
            $mol_dom_render_attributes(node, attr);
            $mol_dom_render_styles(node, style);
            return node;
        }
        auto() {
            return [];
        }
        render() {
            const node = this.dom_node_actual();
            const sub = this.sub_visible();
            if (!sub)
                return;
            const nodes = sub.map(child => {
                if (child == null)
                    return null;
                return (child instanceof $mol_view)
                    ? child.dom_node()
                    : child instanceof $mol_dom_context.Node
                        ? child
                        : String(child);
            });
            $mol_dom_render_children(node, nodes);
            for (const el of sub)
                if (el && typeof el === 'object' && 'dom_tree' in el)
                    el['dom_tree']();
            $mol_dom_render_fields(node, this.field());
        }
        static view_classes() {
            const proto = this.prototype;
            let current = proto;
            const classes = [];
            while (current) {
                if (current.constructor.name !== classes.at(-1)?.name) {
                    classes.push(current.constructor);
                }
                if (!(current instanceof $mol_view))
                    break;
                current = Object.getPrototypeOf(current);
            }
            return classes;
        }
        static _view_names;
        static view_names(suffix) {
            let cache = Reflect.getOwnPropertyDescriptor(this, '_view_names')?.value;
            if (!cache)
                cache = this._view_names = new Map;
            const cached = cache.get(suffix);
            if (cached)
                return cached;
            const names = [];
            const suffix2 = '_' + suffix[0].toLowerCase() + suffix.substring(1);
            for (const Class of this.view_classes()) {
                if (suffix in Class.prototype)
                    names.push(this.$.$mol_func_name(Class) + suffix2);
                else
                    break;
            }
            cache.set(suffix, names);
            return names;
        }
        view_names_owned() {
            const names = [];
            let owner = $mol_owning_get(this);
            if (!(owner?.host instanceof $mol_view))
                return names;
            const suffix = owner.task.name.trim();
            const suffix2 = '_' + suffix[0].toLowerCase() + suffix.substring(1);
            names.push(...owner.host.constructor.view_names(suffix));
            for (let prefix of owner.host.view_names_owned()) {
                names.push(prefix + suffix2);
            }
            return names;
        }
        view_names() {
            const names = new Set();
            for (let name of this.view_names_owned())
                names.add(name);
            for (let Class of this.constructor.view_classes()) {
                const name = this.$.$mol_func_name(Class);
                if (name)
                    names.add(name);
            }
            return names;
        }
        theme(next) {
            return next;
        }
        attr_static() {
            let attrs = {};
            for (let name of this.view_names())
                attrs[name.replace(/\$/g, '').replace(/^(?=\d)/, '_').toLowerCase()] = '';
            return attrs;
        }
        attr() {
            return {
                mol_theme: this.theme(),
            };
        }
        style() {
            return {};
        }
        field() {
            return {};
        }
        event() {
            return {};
        }
        event_async() {
            return { ...$mol_wire_async(this.event()) };
        }
        plugins() {
            return [];
        }
        [$mol_dev_format_head]() {
            return $mol_dev_format_span({}, $mol_dev_format_native(this));
        }
        /** Deep search view by predicate. */
        *view_find(check, path = []) {
            if (path.length === 0 && check(this))
                return yield [this];
            try {
                const checked = new Set();
                const sub = this.sub();
                for (const item of sub) {
                    if (!(item instanceof $mol_view))
                        continue;
                    if (!check(item))
                        continue;
                    checked.add(item);
                    yield [...path, this, item];
                }
                for (const item of sub) {
                    if (!(item instanceof $mol_view))
                        continue;
                    if (checked.has(item))
                        continue;
                    yield* item.view_find(check, [...path, this]);
                }
            }
            catch (error) {
                if ($mol_promise_like(error))
                    $mol_fail_hidden(error);
                $mol_fail_log(error);
            }
        }
        /** Renders path of views to DOM. */
        force_render(path) {
            const kids = this.sub();
            const index = kids.findIndex(item => {
                if (item instanceof $mol_view) {
                    return path.has(item);
                }
                else {
                    return false;
                }
            });
            if (index >= 0) {
                kids[index].force_render(path);
            }
        }
        /** Renders view to DOM and scroll to it. */
        ensure_visible(view, align = "start") {
            const path = this.view_find(v => v === view).next().value;
            this.force_render(new Set(path));
            try {
                this.dom_final();
            }
            finally {
                view.dom_node().scrollIntoView({ block: align });
            }
        }
        bring() {
            const win = this.$.$mol_dom_context;
            if (win.parent !== win.self && !win.document.hasFocus())
                return;
            // new this.$.$mol_after_frame( ()=> {
            // 	this.dom_node().scrollIntoView({ block: 'start', inline: 'nearest' })
            // } )
            new this.$.$mol_after_timeout(0, () => {
                this.focused(true);
            });
        }
        destructor() {
            const node = $mol_wire_probe(() => this.dom_node());
            if (!node)
                return;
            const events = $mol_wire_probe(() => this.event_async());
            if (!events)
                return;
            for (let event_name in events) {
                node.removeEventListener(event_name, events[event_name]);
            }
        }
    }
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "title", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "focused", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "dom_name", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "minimal_width", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "minimal_height", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "view_rect", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "dom_id", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_node", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_final", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_tree", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_node_actual", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "render", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "view_names_owned", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "view_names", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "event_async", null);
    __decorate([
        $mol_mem_key
    ], $mol_view, "Root", null);
    __decorate([
        $mol_mem
    ], $mol_view, "roots", null);
    __decorate([
        $mol_mem
    ], $mol_view, "auto", null);
    __decorate([
        $mol_memo.method
    ], $mol_view, "view_classes", null);
    $.$mol_view = $mol_view;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Plugin is component without its own DOM element, but instead uses the owner DOM element */
    class $mol_plugin extends $mol_view {
        dom_node_external(next) {
            return next ?? $mol_owning_get(this).host.dom_node();
        }
        render() {
            this.dom_node_actual();
        }
    }
    $.$mol_plugin = $mol_plugin;
})($ || ($ = {}));

;
	($.$mol_theme_auto) = class $mol_theme_auto extends ($.$mol_plugin) {
		dark(){
			return "$mol_theme_dark";
		}
		theme(){
			return (this.dark());
		}
		light(){
			return "$mol_theme_light";
		}
		attr(){
			return {"mol_theme": (this.theme())};
		}
	};


;
"use strict";
var $;
(function ($) {
    class $mol_media extends $mol_object2 {
        static match(query, next) {
            if (next !== undefined)
                return next;
            const res = this.$.$mol_dom_context.matchMedia?.(query) ?? {};
            res.onchange = () => this.match(query, res.matches);
            return res.matches;
        }
    }
    __decorate([
        $mol_mem_key
    ], $mol_media, "match", null);
    $.$mol_media = $mol_media;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /**
     * Decorates method to fiber to ensure it is executed only once inside other fiber from [mol_wire](../wire/README.md)
     * @see https://mol.hyoo.ru/#!section=docs/=1fcpsq_1wh0h2
     */
    $.$mol_action = $mol_wire_method;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** State of arguments like `foo=bar xxx` */
    class $mol_state_arg extends $mol_object {
        prefix;
        static prolog = '';
        static separator = ' ';
        static href(next) {
            return next || process.argv.slice(2).join(' ');
        }
        static href_normal() {
            return this.link({});
        }
        static dict(next) {
            if (next !== void 0)
                this.href(this.make_link(next));
            var href = this.href();
            var chunks = href.split(' ');
            var params = {};
            chunks.forEach(chunk => {
                if (!chunk)
                    return;
                var vals = chunk.split('=').map(decodeURIComponent);
                params[vals.shift()] = vals.join('=');
            });
            return params;
        }
        static value(key, next) {
            if (next === void 0)
                return this.dict()[key] ?? null;
            this.href(this.link({ [key]: next }));
            return next;
        }
        static link(next) {
            const params = {};
            var prev = this.dict();
            for (var key in prev) {
                params[key] = prev[key];
            }
            for (var key in next) {
                params[key] = next[key];
            }
            return this.make_link(params);
        }
        static make_link(next) {
            const chunks = [];
            for (const key in next) {
                if (next[key] !== null) {
                    chunks.push([key, next[key]].map(encodeURIComponent).join('='));
                }
            }
            return chunks.join(' ');
        }
        static go(next) {
            this.href(this.link(next));
        }
        static commit() { }
        constructor(prefix = '') {
            super();
            this.prefix = prefix;
        }
        value(key, next) {
            return this.constructor.value(this.prefix + key, next);
        }
        sub(postfix) {
            return new this.constructor(this.prefix + postfix + '.');
        }
        link(next) {
            const prefix = this.prefix;
            const dict = {};
            for (var key in next) {
                dict[prefix + key] = next[key];
            }
            return this.constructor.link(dict);
        }
    }
    __decorate([
        $mol_mem
    ], $mol_state_arg, "href", null);
    __decorate([
        $mol_mem
    ], $mol_state_arg, "href_normal", null);
    __decorate([
        $mol_mem
    ], $mol_state_arg, "dict", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_arg, "value", null);
    __decorate([
        $mol_action
    ], $mol_state_arg, "go", null);
    $.$mol_state_arg = $mol_state_arg;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_storage extends $mol_object2 {
        /** Is storage a long term. */
        static persisted(next) {
            return false;
        }
        /** Total storage quota in bytes. */
        static total() {
            return 0;
        }
        /** Total storage usage in bytes. */
        static used() {
            return 0;
        }
        /** Minimum available free space in bytes. */
        static free() {
            return this.total() - this.used();
        }
        /** Fulfillness of storage. */
        static portion() {
            const total = this.total();
            if (!total)
                return 1;
            return this.used() / total;
        }
        /**
         * Fulfillness logarithmic level.
         * `0` - empty
         * `1` - half free
         * `2` - quart free
         * `Infinity` - fulfilled
         */
        static level() {
            return Math.floor(-Math.log2(1 - this.portion()));
        }
    }
    $.$mol_storage = $mol_storage;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Disable reaping of current subscriber
     */
    function $mol_wire_solid() {
        let current = $mol_wire_auto();
        if (current.temp)
            current = current.host;
        if (current.reap !== nothing) {
            current?.sub_on(sub, sub.data.length);
        }
        current.reap = nothing;
    }
    $.$mol_wire_solid = $mol_wire_solid;
    const nothing = () => { };
    const sub = new $mol_wire_pub_sub;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_mem_persist = $mol_wire_solid;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** State of time moment */
    class $mol_state_time extends $mol_object {
        static task(precision, reset) {
            if (precision) {
                return new $mol_after_timeout(precision, () => this.task(precision, null));
            }
            else {
                return new $mol_after_frame(() => this.task(precision, null));
            }
        }
        static now(precision) {
            this.task(precision);
            return Date.now();
        }
    }
    __decorate([
        $mol_mem_key
    ], $mol_state_time, "task", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_time, "now", null);
    $.$mol_state_time = $mol_state_time;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_storage_node extends $mol_storage {
        static persisted() {
            return true;
        }
        static stats() {
            $mol_mem_persist();
            $mol_state_time.now(1000);
            return $node.fs.statfsSync('.');
        }
        static total() {
            const { blocks, bsize } = this.stats();
            return blocks * bsize;
        }
        static used() {
            const { blocks, bfree, bsize } = this.stats();
            return (blocks - bfree) * bsize;
        }
        static free() {
            const { bfree, bsize } = this.stats();
            return bfree * bsize;
        }
        static portion() {
            const { blocks, bfree } = this.stats();
            if (!blocks)
                return 1;
            return (blocks - bfree) / blocks;
        }
    }
    __decorate([
        $mol_mem
    ], $mol_storage_node, "stats", null);
    $.$mol_storage_node = $mol_storage_node;
    $.$mol_storage = $.$mol_storage_node;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_state_local extends $mol_object {
        static 'native()';
        static native() {
            if (this['native()'])
                return this['native()'];
            check: try {
                const native = $mol_dom_context.localStorage;
                if (!native)
                    break check;
                native.setItem('', '');
                native.removeItem('');
                return this['native()'] = native;
            }
            catch (error) {
                console.warn(error);
            }
            return this['native()'] = {
                getItem(key) {
                    return this[':' + key];
                },
                setItem(key, value) {
                    this[':' + key] = value;
                },
                removeItem(key) {
                    this[':' + key] = void 0;
                }
            };
        }
        static changes(next) { return next; }
        static value(key, next) {
            this.changes();
            if (next === void 0)
                return JSON.parse(this.native().getItem(key) || 'null');
            if (next === null) {
                this.native().removeItem(key);
            }
            else {
                this.native().setItem(key, JSON.stringify(next));
                this.$.$mol_storage.persisted(true);
            }
            return next;
        }
        prefix() { return ''; }
        value(key, next) {
            return $mol_state_local.value(this.prefix() + '.' + key, next);
        }
    }
    __decorate([
        $mol_mem
    ], $mol_state_local, "changes", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_local, "value", null);
    $.$mol_state_local = $mol_state_local;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_lock extends $mol_object {
        promise = null;
        async wait() {
            let next = () => { };
            let destructed = false;
            const task = $mol_wire_auto();
            if (!task)
                return next;
            const destructor = task.destructor.bind(task);
            task.destructor = () => {
                destructor();
                destructed = true;
                next();
            };
            let promise;
            do {
                promise = this.promise;
                await promise;
                if (destructed)
                    return next;
            } while (promise !== this.promise);
            this.promise = new Promise(done => { next = done; });
            return next;
        }
        grab() { return $mol_wire_sync(this).wait(); }
    }
    $.$mol_lock = $mol_lock;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_mem_cached = $mol_wire_probe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_compare_array(a, b) {
        if (a === b)
            return true;
        if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b))
            return false;
        if (a.length !== b.length)
            return false;
        for (let i = 0; i < a.length; i++)
            if (a[i] !== b[i])
                return false;
        return true;
    }
    $.$mol_compare_array = $mol_compare_array;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    const decoders = {};
    function $mol_charset_decode(buffer, encoding = 'utf8') {
        let decoder = decoders[encoding];
        if (!decoder)
            decoder = decoders[encoding] = new TextDecoder(encoding);
        return decoder.decode(buffer);
    }
    $.$mol_charset_decode = $mol_charset_decode;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    let buf = new Uint8Array(2 ** 12); // 4KB Mem Page
    /** Temporary buffer. Recursive usage isn't supported. */
    function $mol_charset_buffer(size) {
        if (buf.byteLength < size)
            buf = new Uint8Array(size);
        return buf;
    }
    $.$mol_charset_buffer = $mol_charset_buffer;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_charset_encode(str) {
        const buf = $mol_charset_buffer(str.length * 3);
        return buf.slice(0, $mol_charset_encode_to(str, buf));
    }
    $.$mol_charset_encode = $mol_charset_encode;
    function $mol_charset_encode_to(str, buf, from = 0) {
        let pos = from;
        for (let i = 0; i < str.length; i++) {
            let code = str.charCodeAt(i);
            if (code < 0x80) { // ASCII - 1 octet
                buf[pos++] = code;
            }
            else if (code < 0x800) { // 2 octet
                buf[pos++] = 0xc0 | (code >> 6);
                buf[pos++] = 0x80 | (code & 0x3f);
            }
            else if (code < 0xd800 || code >= 0xe000) { // 3 octet
                buf[pos++] = 0xe0 | (code >> 12);
                buf[pos++] = 0x80 | ((code >> 6) & 0x3f);
                buf[pos++] = 0x80 | (code & 0x3f);
            }
            else { // surrogate pair
                const point = ((code - 0xd800) << 10) + str.charCodeAt(++i) + 0x2400;
                buf[pos++] = 0xf0 | (point >> 18);
                buf[pos++] = 0x80 | ((point >> 12) & 0x3f);
                buf[pos++] = 0x80 | ((point >> 6) & 0x3f);
                buf[pos++] = 0x80 | (point & 0x3f);
            }
        }
        return pos - from;
    }
    $.$mol_charset_encode_to = $mol_charset_encode_to;
    function $mol_charset_encode_size(str) {
        let size = 0;
        for (let i = 0; i < str.length; i++) {
            let code = str.charCodeAt(i);
            if (code < 0x80)
                size += 1;
            else if (code < 0x800)
                size += 2;
            else if (code < 0xd800 || code >= 0xe000)
                size += 3;
            else
                size += 4;
        }
        return size;
    }
    $.$mol_charset_encode_size = $mol_charset_encode_size;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file_transaction extends $mol_object {
        path() { return ''; }
        modes() { return []; }
        write(options) {
            throw new Error('Not implemented');
        }
        read() {
            throw new Error('Not implemented');
        }
        truncate(size) {
            throw new Error('Not implemented');
        }
        flush() {
            throw new Error('Not implemented');
        }
        close() {
            throw new Error('Not implemented');
        }
        destructor() {
            this.close();
        }
    }
    $.$mol_file_transaction = $mol_file_transaction;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    let file_modes;
    (function (file_modes) {
        /** create if it doesn't already exist */
        file_modes[file_modes["create"] = $node.fs.constants.O_CREAT] = "create";
        /** truncate to zero size if it already exists */
        file_modes[file_modes["exists_truncate"] = $node.fs.constants.O_TRUNC] = "exists_truncate";
        /** throw exception if it already exists */
        file_modes[file_modes["exists_fail"] = $node.fs.constants.O_EXCL] = "exists_fail";
        file_modes[file_modes["read_only"] = $node.fs.constants.O_RDONLY] = "read_only";
        file_modes[file_modes["write_only"] = $node.fs.constants.O_WRONLY] = "write_only";
        file_modes[file_modes["read_write"] = $node.fs.constants.O_RDWR] = "read_write";
        /** data will be appended to the end */
        file_modes[file_modes["append"] = $node.fs.constants.O_APPEND] = "append";
    })(file_modes || (file_modes = {}));
    function mode_mask(modes) {
        return modes.reduce((res, mode) => res | file_modes[mode], 0);
    }
    class $mol_file_transaction_node extends $mol_file_transaction {
        descr() {
            $mol_wire_solid();
            return $node.fs.openSync(this.path(), mode_mask(this.modes()));
        }
        write({ buffer, offset = 0, length, position = null }) {
            if (Array.isArray(buffer)) {
                return $node.fs.writevSync(this.descr(), buffer, position ?? undefined);
            }
            if (typeof buffer === 'string') {
                return $node.fs.writeSync(this.descr(), buffer, position);
            }
            length = length ?? buffer.byteLength;
            return $node.fs.writeSync(this.descr(), buffer, offset, length, position);
        }
        truncate(size) {
            $node.fs.ftruncateSync(this.descr());
        }
        read() {
            return $mol_file_node_buffer_normalize($node.fs.readFileSync(this.descr()));
        }
        flush() {
            $node.fs.fsyncSync(this.descr());
        }
        close() {
            $node.fs.closeSync(this.descr());
        }
    }
    __decorate([
        $mol_mem
    ], $mol_file_transaction_node.prototype, "descr", null);
    $.$mol_file_transaction_node = $mol_file_transaction_node;
    $.$mol_file_transaction = $mol_file_transaction_node;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file_base extends $mol_object {
        static absolute(path) {
            return this.make({
                path: $mol_const(path)
            });
        }
        static relative(path) {
            throw new Error('Not implemented yet');
        }
        static base = '';
        path() {
            return '.';
        }
        parent() {
            return this.resolve('..');
        }
        exists_cut() { return this.exists(); }
        root() {
            const path = this.path();
            const base = this.constructor.base;
            // Если путь выше или равен base или если parent такойже как и this - считаем это корнем
            return base.startsWith(path) || this == this.parent();
        }
        stat(next, virt) {
            const path = this.path();
            const parent = this.parent();
            // Отслеживать проверку наличия родительской папки не стоит до корня диска
            // Лучше ограничить mam-ом
            if (!this.root()) {
                /*
                Если parent папка удалилась, надо ресетнуть все объекты в ней на любой глубине.
                Например, rm -rf с последующим git pull: parent папка может удалиться, потом создасться,
                а текущая папка успеет только удалиться до момента выполнения stat.
                Поэтому parent.exists() не запустит перевычисления, нужна именно parent.version()

                Однако, parent.version() меняется не только при удалении, будет ложное срабатывание
                С этим придется мириться, красивого решения пока нет.
                */
                parent.version();
            }
            parent.watcher();
            if (virt)
                return next ?? null;
            return next ?? this.info(path);
        }
        static changed = new Set;
        static frame = null;
        static changed_add(type, path) {
            if (/([\/\\]\.|___$)/.test(path))
                return;
            const file = this.relative(path.at(-1) === '/' ? path.slice(0, -1) : path);
            // console.log(type, path)
            // add (change): добавился файл - у parent надо обновить список sub, если он был заюзан
            // change, unlink (rename): обновился или удалился файл - ресетим
            // addDir (change), добавилась папка, у parent обновляем список директорий в sub
            // дочерние ресетим
            // unlinkDir (rename), удалилась папка, ресетим ее
            // stat у всех дочерних обновится сам, т.к. связан с parent.version()
            this.changed.add(file);
            if (!this.watching)
                return;
            // throttle, пока события поступают не сбрасываем.
            // аналог awaitWriteFinish из chokidar
            // интервалы между change-сообщениями модифицируемого файла должны быть меньше watch_debounce
            this.frame?.destructor();
            this.frame = new this.$.$mol_after_timeout(this.watch_debounce(), () => {
                if (!this.watching)
                    return;
                this.watching = false;
                $mol_wire_async(this).flush();
            });
        }
        /**
         * Должно быть больше, чем время между событиями от вотчера при записи внешним процессом.
         * Иначе запуск ресетов паралельно с изменением может привести к неконсистентности.
         */
        static watch_debounce() { return 500; }
        static flush() {
            // Пока flush работает, вотчер сюда не заходит, но может добавлять новые изменения
            // на каждом перезапуске они применятся
            // Пока run выполняется, изменения накапливаются, в конце run вызывается flush
            // Пока применяются изменения, run должен ожидать конца flush
            for (const file of this.changed) {
                const parent = file.parent();
                try {
                    if ($mol_wire_probe(() => parent.sub()))
                        parent.sub(null);
                    file.reset();
                }
                catch (error) {
                    if ($mol_fail_catch(error))
                        $mol_fail_log(error);
                }
            }
            this.changed.clear();
            this.watching = true;
            // this.watch_wd?.destructor()
            // this.watch_wd = null
        }
        static watching = true;
        static lock = new $mol_lock;
        static watch_off(path) {
            this.watching = false;
            // run должен ожидать конца flush
            this.flush();
            this.watching = false;
            /*
            watch запаздывает и событие может прилететь через 3 сек после окончания сайд эффекта
            поэтому добавляем папку, которую меняет side_effect
            Когда дойдет до выполнения flush, он ресетнет ее
            
            Иначе будут лишние срабатывания
            Например, удалили hyoo/board, watch ресетит и exists начинает отдавать false, срабатывает git clone
            Сразу после него событие addDir еще не успело прийти,
            на следующем перезапуске вызывается git pull, т.к.
            с точки зрения реактивной системы hyoo/board еще не существует.
            */
            this.changed.add(this.absolute(path));
        }
        // protected static watch_wd = null as null | $mol_after_timeout
        static unwatched(side_effect, affected_dir) {
            // ждем, пока выполнится предыдущий unwatched
            const unlock = this.lock.grab();
            this.watch_off(affected_dir);
            try {
                const result = side_effect();
                this.flush();
                unlock();
                return result;
            }
            catch (e) {
                if (!$mol_promise_like(e)) {
                    this.flush();
                    unlock();
                }
                $mol_fail_hidden(e);
            }
        }
        reset() {
            this.stat(null);
        }
        modified() { return this.stat()?.mtime ?? null; }
        version() {
            const next = this.stat()?.mtime.getTime().toString(36).toUpperCase() ?? '';
            // console.log('version', next, this.path())
            return next;
        }
        info(path) { return null; }
        ensure() { }
        drop() { }
        copy(to) { }
        read() { return new Uint8Array; }
        write(buffer) { }
        kids() {
            return [];
        }
        readable(opts) {
            return new ReadableStream;
        }
        writable(opts) {
            return new WritableStream;
        }
        // open( ... modes: readonly $mol_file_mode[] ) { return 0 }
        buffer(next) {
            // Если версия пустая - возвращаем пустой буфер
            let readed = new Uint8Array();
            if (next === undefined) {
                // Если меняется версия файла, буфер надо перечитать
                if (this.version())
                    readed = this.read();
            }
            const prev = $mol_mem_cached(() => this.buffer());
            const changed = prev === undefined || !$mol_compare_array(prev, next ?? readed);
            if (prev !== undefined && changed) {
                // Логируем, если повторно читаем/пишем и буфер поменялся
                this.$.$mol_log3_rise({
                    place: `$mol_file_node.buffer()`,
                    message: 'Changed',
                    path: this.relate(),
                });
            }
            if (next === undefined)
                return changed ? readed : prev;
            // Если буфер при записи не поменялся и файл не удаляли перед этим - не записываем новую версию.
            // Если записывать, это приведет к смене mtime и вотчер снова триггернется, даже если содержимое файла не поменялось.
            // В этом алгоритме есть изъян.
            // Если файл записали, потом отключили вотчер, кто-то из вне его поменял, потом включили вотчер, снова записали тот же буфер,
            // то буфер не запишется на диск, т.к. кэш не консистентен с диском.
            if (!changed && this.exists())
                return prev;
            this.parent().exists(true);
            this.stat(this.stat_make(next.length), 'virt');
            this.write(next);
            return next;
        }
        stat_make(size) {
            const now = new Date();
            return {
                type: 'file',
                size,
                atime: now,
                mtime: now,
                ctime: now,
            };
        }
        clone(to) {
            if (!this.exists())
                return null;
            const target = this.constructor.absolute(to);
            try {
                this.version();
                target.parent().exists(true);
                this.copy(to);
                target.reset();
                return target;
            }
            catch (error) {
                if ($mol_fail_catch(error)) {
                    console.error(error);
                }
            }
            return null;
        }
        // static watch_root = ''
        // static watcher_warned = false
        watcher() {
            // const constructor = this.constructor as typeof $mol_file_base
            // if (! constructor.watcher_warned) {
            // 	console.warn(`${constructor}.watcher() not implemented`)
            // 	constructor.watcher_warned = true
            // }
            return {
                destructor() { }
            };
        }
        exists(next) {
            const exists = Boolean(this.stat());
            // console.log('exists current', exists, 'next', next, this.path())
            if (next === undefined)
                return exists;
            if (next === exists)
                return exists;
            if (next) {
                this.parent().exists(true);
                this.ensure();
            }
            else {
                this.drop();
            }
            this.reset();
            return next;
        }
        type() {
            return this.stat()?.type ?? '';
        }
        name() {
            return this.path().replace(/^.*\//, '');
        }
        ext() {
            const match = /((?:\.\w+)+)$/.exec(this.path());
            return match ? match[1].substring(1) : '';
        }
        text(next, virt) {
            // Если записываем text, и вотчер ресетнул записанный файл,
            // то надо снова его обновить, вызвать логику, которая делала пуш в text.
            // Например файл удалили, потом снова создали, версия поменялась - перезаписываем
            // Если использовать version, то вновь созданный файл, через вотчер запустит свое пересоздание
            if (next !== undefined)
                this.exists();
            return this.text_int(next, virt);
        }
        text_int(next, virt) {
            if (virt) {
                this.stat(this.stat_make(0), 'virt');
                return next;
            }
            if (next === undefined) {
                return $mol_charset_decode(this.buffer());
            }
            else {
                const buffer = $mol_charset_encode(next);
                this.buffer(buffer);
                return next;
            }
        }
        sub(reset) {
            if (!this.exists())
                return [];
            if (this.type() !== 'dir')
                return [];
            this.version();
            // Если дочерний file удалился, список надо обновить
            return this.kids().filter(file => file.exists());
        }
        resolve(path) {
            throw new Error('implement');
        }
        relate(base = this.constructor.relative('.')) {
            const base_path = base.path();
            const path = this.path();
            return path.startsWith(base_path) ? path.slice(base_path.length) : path;
        }
        find(include, exclude) {
            const found = [];
            const sub = this.sub();
            for (const child of sub) {
                const child_path = child.path();
                if (exclude && child_path.match(exclude))
                    continue;
                if (!include || child_path.match(include))
                    found.push(child);
                if (child.type() === 'dir') {
                    const sub_child = child.find(include, exclude);
                    for (const child of sub_child)
                        found.push(child);
                }
            }
            return found;
        }
        size() {
            switch (this.type()) {
                case 'file': return this.stat()?.size ?? 0;
                default: return 0;
            }
        }
        toJSON() {
            return this.path();
        }
        open(...modes) {
            return this.$.$mol_file_transaction.make({
                path: () => this.path(),
                modes: () => modes
            });
        }
    }
    __decorate([
        $mol_action
    ], $mol_file_base.prototype, "exists_cut", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "stat", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "modified", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "version", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base.prototype, "readable", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base.prototype, "writable", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "buffer", null);
    __decorate([
        $mol_action
    ], $mol_file_base.prototype, "stat_make", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base.prototype, "clone", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "exists", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "type", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "text_int", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "sub", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "size", null);
    __decorate([
        $mol_action
    ], $mol_file_base.prototype, "open", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base, "absolute", null);
    __decorate([
        $mol_action
    ], $mol_file_base, "flush", null);
    __decorate([
        $mol_action
    ], $mol_file_base, "watch_off", null);
    $.$mol_file_base = $mol_file_base;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file extends $mol_file_base {
    }
    $.$mol_file = $mol_file;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function stat_convert(stat) {
        if (!stat)
            return null;
        let type;
        if (stat.isDirectory())
            type = 'dir';
        if (stat.isFile())
            type = 'file';
        if (stat.isSymbolicLink())
            type = 'link';
        if (!type)
            return $mol_fail(new Error(`Unsupported file type`));
        return {
            type,
            size: Number(stat.size),
            atime: stat.atime,
            mtime: stat.mtime,
            ctime: stat.ctime
        };
    }
    function $mol_file_node_buffer_normalize(buf) {
        return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
    }
    $.$mol_file_node_buffer_normalize = $mol_file_node_buffer_normalize;
    class $mol_file_node extends $mol_file {
        static relative(path) {
            return this.absolute($node.path.resolve(this.base, path).replace(/\\/g, '/'));
        }
        watcher(reset) {
            const path = this.path();
            const root = this.root();
            // Если папки/файла нет, watch упадет с ошибкой
            // exists обратится к parent.version и parent.watcher
            // Поэтому у root-папки и выше не надо вызывать exists, иначе поднимется выше base до корня диска
            // exists вызывать надо, что б пересоздавать вотчер при появлении папки или файла
            if (!root && !this.exists())
                return super.watcher();
            let watcher;
            try {
                // Между exists и watch файл может удалиться, в любом случае надо обрабатывать ENOENT
                watcher = $node.fs.watch(path);
            }
            catch (error) {
                if (!(error instanceof Error))
                    error = new Error('Unknown watch error', { cause: error });
                error.message += '\n' + path;
                if (root || error.code !== 'ENOENT') {
                    this.$.$mol_fail_log(error);
                }
                // Если файла нет - вотчер не создается, создастся потом, когда exists поменяется на true.
                // Если создание упало с другой ошибкой - не ломаем работу mol_file, деградируем до не реактивной fs.
                return super.watcher();
            }
            watcher.on('change', (type, name) => {
                if (!name)
                    return;
                const path = $node.path.join(this.path(), name.toString());
                this.constructor.changed_add(type, path);
            });
            watcher.on('error', e => this.$.$mol_fail_log(e));
            let destructed = false;
            watcher.on('close', () => {
                // Если в процессе работы вотчер сам закрылся, надо его переоткрыть
                if (!destructed)
                    setTimeout(() => $mol_wire_async(this).watcher(null), 500);
            });
            return {
                destructor() {
                    destructed = true;
                    watcher.close();
                }
            };
        }
        info(path) {
            try {
                return stat_convert($node.fs.statSync(path));
            }
            catch (error) {
                if (this.$.$mol_fail_catch(error)) {
                    if (error.code === 'ENOENT')
                        return null;
                    if (error.code === 'EPERM')
                        return null;
                    error.message += '\n' + path;
                    this.$.$mol_fail_hidden(error);
                }
            }
            return null;
        }
        ensure() {
            const path = this.path();
            try {
                $node.fs.mkdirSync(path, { recursive: true });
                return null;
            }
            catch (e) {
                if (this.$.$mol_fail_catch(e)) {
                    if (e.code === 'EEXIST')
                        return null;
                    e.message += '\n' + path;
                    this.$.$mol_fail_hidden(e);
                }
            }
        }
        copy(to) {
            $node.fs.copyFileSync(this.path(), to);
        }
        drop() {
            $node.fs.unlinkSync(this.path());
        }
        read() {
            const path = this.path();
            try {
                return $mol_file_node_buffer_normalize($node.fs.readFileSync(path));
            }
            catch (error) {
                if (!$mol_promise_like(error)) {
                    error.message += '\n' + path;
                }
                $mol_fail_hidden(error);
            }
        }
        write(buffer) {
            const path = this.path();
            try {
                $node.fs.writeFileSync(path, buffer);
            }
            catch (error) {
                if (this.$.$mol_fail_catch(error)) {
                    error.message += '\n' + path;
                }
                return this.$.$mol_fail_hidden(error);
            }
        }
        kids() {
            const path = this.path();
            try {
                const kids = $node.fs.readdirSync(path)
                    .filter(name => !/^\.+$/.test(name))
                    .map(name => this.resolve(name));
                return kids;
            }
            catch (e) {
                if (this.$.$mol_fail_catch(e)) {
                    if (e.code === 'ENOENT')
                        return [];
                    e.message += '\n' + path;
                }
                $mol_fail_hidden(e);
            }
        }
        resolve(path) {
            return this.constructor
                .relative($node.path.join(this.path(), path));
        }
        relate(base = this.constructor.relative('.')) {
            return $node.path.relative(base.path(), this.path()).replace(/\\/g, '/');
        }
        readable(opts) {
            const { Readable } = $node['node:stream'];
            const stream = $node.fs.createReadStream(this.path(), {
                flags: 'r',
                autoClose: true,
                start: opts?.start,
                end: opts?.end,
                encoding: 'binary',
            });
            return Readable.toWeb(stream);
        }
        writable(opts) {
            const { Writable } = $node['node:stream'];
            const stream = $node.fs.createWriteStream(this.path(), {
                flags: 'w+',
                autoClose: true,
                start: opts?.start,
                encoding: 'binary',
            });
            return Writable.toWeb(stream);
        }
    }
    __decorate([
        $mol_mem
    ], $mol_file_node.prototype, "watcher", null);
    __decorate([
        $mol_action
    ], $mol_file_node.prototype, "info", null);
    __decorate([
        $mol_action
    ], $mol_file_node.prototype, "ensure", null);
    __decorate([
        $mol_action
    ], $mol_file_node.prototype, "copy", null);
    __decorate([
        $mol_action
    ], $mol_file_node.prototype, "drop", null);
    __decorate([
        $mol_action
    ], $mol_file_node.prototype, "read", null);
    __decorate([
        $mol_action
    ], $mol_file_node.prototype, "write", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_node.prototype, "readable", null);
    __decorate([
        $mol_mem
    ], $mol_file_node.prototype, "writable", null);
    $.$mol_file_node = $mol_file_node;
    $.$mol_file = $mol_file_node;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_state_local_node extends $mol_state_local {
        static dir() {
            const base = process.env.XDG_DATA_HOME || ($node.os.homedir() + '/.local/share');
            return $mol_file.absolute(base).resolve('./mol_state_local');
        }
        static value(key, next) {
            const file = this.dir().resolve(encodeURIComponent(key) + '.json');
            if (next === null) {
                file.exists(false);
                return null;
            }
            const arg = next === undefined ? undefined : JSON.stringify(next);
            return JSON.parse(file.text(arg) || 'null');
        }
    }
    __decorate([
        $mol_mem
    ], $mol_state_local_node, "dir", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_local_node, "value", null);
    $.$mol_state_local_node = $mol_state_local_node;
    $.$mol_state_local = $mol_state_local_node;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function parse(theme) {
        if (theme === 'true')
            return true;
        if (theme === 'false')
            return false;
        return null;
    }
    // Get once because chrome switches to light on print
    const base = $.$mol_media.match('(prefers-color-scheme: light)');
    /**
     * Switcher between light/dark themes (usually for `mol_theme_auto` plugin).
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
     */
    function $mol_lights(next) {
        const arg = parse(this.$mol_state_arg.value('mol_lights'));
        if (next === undefined) {
            return arg ?? this.$mol_state_local.value('$mol_lights') ?? base;
        }
        else {
            if (arg === null) {
                this.$mol_state_local.value('$mol_lights', next === base ? null : next);
            }
            else {
                this.$mol_state_arg.value('mol_lights', String(next));
            }
            return next;
        }
    }
    $.$mol_lights = $mol_lights;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * The [plugin](../../plugin/readme.md) which defines theme based on [mol_lights](../../lights/readme.md).
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
         */
        class $mol_theme_auto extends $.$mol_theme_auto {
            theme() {
                return this.$.$mol_lights() ? this.light() : this.dark();
            }
        }
        $$.$mol_theme_auto = $mol_theme_auto;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_image) = class $mol_image extends ($.$mol_view) {
		uri(){
			return "";
		}
		title(){
			return "";
		}
		loading(){
			return "lazy";
		}
		decoding(){
			return "async";
		}
		cors(){
			return null;
		}
		natural_width(){
			return 0;
		}
		natural_height(){
			return 0;
		}
		load(next){
			if(next !== undefined) return next;
			return null;
		}
		dom_name(){
			return "img";
		}
		attr(){
			return {
				...(super.attr()), 
				"src": (this.uri()), 
				"title": (this.hint()), 
				"alt": (this.title()), 
				"loading": (this.loading()), 
				"decoding": (this.decoding()), 
				"crossOrigin": (this.cors()), 
				"width": (this.natural_width()), 
				"height": (this.natural_height())
			};
		}
		event(){
			return {"load": (next) => (this.load(next))};
		}
		minimal_width(){
			return 16;
		}
		minimal_height(){
			return 16;
		}
	};
	($mol_mem(($.$mol_image.prototype), "load"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_image extends $.$mol_image {
            natural_width(next) {
                const dom = this.dom_node();
                if (dom.naturalWidth)
                    return dom.naturalWidth;
                const found = this.uri().match(/\bwidth=(\d+)/);
                return found ? Number(found[1]) : null;
            }
            natural_height(next) {
                const dom = this.dom_node();
                if (dom.naturalHeight)
                    return dom.naturalHeight;
                const found = this.uri().match(/\bheight=(\d+)/);
                return found ? Number(found[1]) : null;
            }
            load() {
                this.natural_width(null);
                this.natural_height(null);
            }
        }
        __decorate([
            $mol_mem
        ], $mol_image.prototype, "natural_width", null);
        __decorate([
            $mol_mem
        ], $mol_image.prototype, "natural_height", null);
        $$.$mol_image = $mol_image;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/image/image.view.css", "[mol_image] {\n\tborder-radius: var(--mol_gap_round);\n\toverflow: hidden;\n\tflex: 0 1 auto;\n\tmax-width: 100%;\n\tobject-fit: cover;\n\theight: fit-content;\n}\n");
})($ || ($ = {}));

;
	($.$mol_link) = class $mol_link extends ($.$mol_view) {
		uri_toggle(){
			return "";
		}
		uri_unsafe(){
			return (this.uri_toggle());
		}
		hint(){
			return "";
		}
		hint_safe(){
			return (this.hint());
		}
		target(){
			return "_self";
		}
		file_name(){
			return "";
		}
		current(){
			return false;
		}
		relation(){
			return "";
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		click(next){
			return (this.event_click(next));
		}
		uri(){
			return "";
		}
		dom_name(){
			return "a";
		}
		uri_off(){
			return "";
		}
		uri_native(){
			return null;
		}
		external(){
			return false;
		}
		attr(){
			return {
				...(super.attr()), 
				"href": (this.uri_unsafe()), 
				"title": (this.hint_safe()), 
				"target": (this.target()), 
				"download": (this.file_name()), 
				"mol_link_current": (this.current()), 
				"rel": (this.relation())
			};
		}
		sub(){
			return [(this.title())];
		}
		arg(){
			return {};
		}
		event(){
			return {...(super.event()), "click": (next) => (this.click(next))};
		}
	};
	($mol_mem(($.$mol_link.prototype), "event_click"));


;
"use strict";
var $;
(function ($) {
    function $mol_dom_safe_uri(uri) {
        return uri.replace(/^(?=\w+script+:)/, 'about:blank#');
    }
    $.$mol_dom_safe_uri = $mol_dom_safe_uri;
    function $mol_dom_safe_attr(val) {
        return val;
    }
    $.$mol_dom_safe_attr = $mol_dom_safe_attr;
    $.$mol_dom_safe_rules = {
        // defaults
        '': { id: $mol_dom_safe_attr },
        // special
        a: { href: $mol_dom_safe_uri },
        img: {
            src: $mol_dom_safe_uri,
            width: $mol_dom_safe_attr,
            height: $mol_dom_safe_attr,
        },
        object: { src: $mol_dom_safe_uri },
        // blocks
        div: {},
        p: {},
        h1: {},
        h2: {},
        h3: {},
        h4: {},
        h5: {},
        h6: {},
        blockquote: {},
        pre: {},
        ul: {},
        ol: {},
        li: {},
        details: {},
        section: {},
        summary: {},
        hr: {},
        table: {},
        tr: {},
        td: {},
        // inlines
        span: {},
        strong: {},
        em: {},
        br: {},
        ins: {},
        del: {},
        code: {},
    };
    function $mol_dom_safe(nodes) {
        const res = [];
        for (const node of nodes) {
            if (node.nodeType === node.TEXT_NODE) {
                res.push(node);
                continue;
            }
            if (node.nodeType === node.ELEMENT_NODE) {
                const kids = this.$mol_dom_safe([...node.childNodes]);
                const allowed = this.$mol_dom_safe_rules[node.localName];
                if (!allowed) {
                    res.push(...kids);
                    continue;
                }
                for (const attr of [...node.attributes]) {
                    const proc = allowed[attr.localName] ?? this.$mol_dom_safe_rules[''][attr.localName];
                    if (proc)
                        attr.nodeValue = proc(attr.nodeValue);
                    else
                        node.removeAttribute(attr.nodeName);
                }
                $mol_dom_render_children(node, kids);
                res.push(node);
                continue;
            }
        }
        return res;
    }
    $.$mol_dom_safe = $mol_dom_safe;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    function $mol_style_sheet(Component, config0) {
        let rules = [];
        const block = $mol_dom_qname($mol_ambient({}).$mol_func_name(Component));
        const kebab = (name) => name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
        const make_class = (prefix, path, config) => {
            const props = [];
            const selector = (prefix, path) => {
                if (path.length === 0)
                    return prefix || `[${block}]`;
                let res = `[${block}_${path.join('_')}]`;
                if (prefix)
                    res = prefix + ' :where(' + res + ')';
                return res;
            };
            for (const key of Object.keys(config).reverse()) {
                if (/^(--)?[a-z]/.test(key)) {
                    const addProp = (keys, val) => {
                        if (Array.isArray(val)) {
                            if (val[0] && [Array, Object].includes(val[0].constructor)) {
                                val = val.map(v => {
                                    return Object.entries(v).map(([n, a]) => {
                                        if (a === true)
                                            return kebab(n);
                                        if (a === false)
                                            return null;
                                        return String(a);
                                    }).filter(Boolean).join(' ');
                                }).join(',');
                            }
                            else {
                                val = val.join(' ');
                            }
                            props.push(`\t${keys.join('-')}: ${val};\n`);
                        }
                        else if (val.constructor === Object) {
                            for (let suffix of Object.keys(val).reverse()) {
                                addProp([...keys, kebab(suffix)], val[suffix]);
                            }
                        }
                        else {
                            props.push(`\t${keys.join('-')}: ${val};\n`);
                        }
                    };
                    addProp([kebab(key)], config[key]);
                }
                else if (/^[A-Z]/.test(key)) {
                    make_class(prefix, [...path, key.toLowerCase()], config[key]);
                }
                else if (key[0] === '$') {
                    make_class(selector(prefix, path) + ' :where([' + $mol_dom_qname(key) + '])', [], config[key]);
                }
                else if (key === '>') {
                    const types = config[key];
                    for (let type of Object.keys(types).reverse()) {
                        make_class(selector(prefix, path) + ' > :where([' + $mol_dom_qname(type) + '])', [], types[type]);
                    }
                }
                else if (key === '@') {
                    const attrs = config[key];
                    for (let name of Object.keys(attrs).reverse()) {
                        for (let val in attrs[name]) {
                            make_class(selector(prefix, path) + ':where([' + name + '=' + JSON.stringify(val) + '])', [], attrs[name][val]);
                        }
                    }
                }
                else if (key === '@media' || key === '@container' || key === '@supports') {
                    const media = config[key];
                    for (let query of Object.keys(media).reverse()) {
                        rules.push('}\n');
                        make_class(prefix, path, media[query]);
                        rules.push(`${key} ${query} {\n`);
                    }
                }
                else if (key === '@starting-style') {
                    const styles = config[key];
                    rules.push('}\n');
                    make_class(prefix, path, styles);
                    rules.push(`${key} {\n`);
                }
                else if (key[0] === '[' && key[key.length - 1] === ']') {
                    const attr = key.slice(1, -1);
                    const vals = config[key];
                    for (let val of Object.keys(vals).reverse()) {
                        make_class(selector(prefix, path) + ':where([' + attr + '=' + JSON.stringify(val) + '])', [], vals[val]);
                    }
                }
                else {
                    make_class(selector(prefix, path) + key, [], config[key]);
                }
            }
            if (props.length) {
                rules.push(`${selector(prefix, path)} {\n${props.reverse().join('')}}\n`);
            }
        };
        make_class('', [], config0);
        return rules.reverse().join('');
    }
    $.$mol_style_sheet = $mol_style_sheet;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * CSS in TS.
     * Statically typed CSS style sheets. Following samples show which CSS code are generated from TS code.
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    function $mol_style_define(Component, config) {
        return $mol_style_attach(Component.name, $mol_style_sheet(Component, config));
    }
    $.$mol_style_define = $mol_style_define;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Dynamic hyperlink. It can add, change or remove parameters. A link that leads to the current page has [mol_link_current] attribute set to true.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_link_demo
         */
        class $mol_link extends $.$mol_link {
            uri_toggle() {
                return this.current() ? this.uri_off() : this.uri();
            }
            uri() {
                return new this.$.$mol_state_arg(this.state_key()).link(this.arg());
            }
            uri_off() {
                const arg2 = {};
                for (let i in this.arg())
                    arg2[i] = null;
                return new this.$.$mol_state_arg(this.state_key()).link(arg2);
            }
            uri_native() {
                const base = this.$.$mol_state_arg.href();
                return new URL(this.uri(), base);
            }
            current() {
                const base = this.$.$mol_state_arg.href_normal();
                const target = this.uri_native().toString();
                if (base === target)
                    return true;
                const args = this.arg();
                const keys = Object.keys(args).filter(key => args[key] != null);
                if (keys.length === 0)
                    return false;
                for (const key of keys) {
                    if (this.$.$mol_state_arg.value(key) != args[key])
                        return false;
                }
                return true;
            }
            file_name() {
                return null;
            }
            minimal_height() {
                return Math.max(super.minimal_height(), 24);
            }
            external() {
                return this.uri_native().origin !== $mol_dom_context.location.origin;
            }
            target() {
                return this.external() ? '_blank' : '_self';
            }
            hint_safe() {
                try {
                    return this.hint();
                }
                catch (error) {
                    $mol_fail_log(error);
                    if (error instanceof Error)
                        return '💥' + error.message;
                    return '';
                }
            }
            uri_unsafe() {
                return $mol_dom_safe_uri(super.uri_unsafe());
            }
        }
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri_toggle", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri_off", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri_native", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "current", null);
        $$.$mol_link = $mol_link;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const { rem } = $mol_style_unit;
    $mol_style_define($mol_link, {
        textDecoration: 'none',
        color: $mol_theme.control,
        stroke: 'currentColor',
        cursor: 'pointer',
        padding: $mol_gap.text,
        boxSizing: 'border-box',
        position: 'relative',
        minWidth: rem(2.5),
        minHeight: rem(2.5),
        gap: $mol_gap.space,
        border: {
            radius: $mol_gap.round,
        },
        ':hover': {
            background: {
                color: $mol_theme.hover,
            },
        },
        ':focus': {
            outline: 'none',
        },
        ':focus-visible': {
            outline: 'none',
            background: {
                color: $mol_theme.hover,
            }
        },
        ':active': {
            color: $mol_theme.focus,
        },
        '@': {
            mol_link_current: {
                'true': {
                    color: $mol_theme.current,
                    textShadow: '0 0',
                }
            }
        },
    });
})($ || ($ = {}));

;
	($.$app_mps_nav) = class $app_mps_nav extends ($.$mol_view) {
		Emblem(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/mps-emblem-small.webp");
			(obj.title) = () => ("Эмблема МОСПРОМСТРОЙ");
			(obj.loading) = () => ("eager");
			return obj;
		}
		Brand_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["КОНСОРЦИУМ «МОСПРОМСТРОЙ»"]);
			return obj;
		}
		Brand_sub(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Девелопмент · ТехЗаказ · Проектирование · Строительство"]);
			return obj;
		}
		Brand_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Brand_title()), (this.Brand_sub())]);
			return obj;
		}
		Brand(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "home"});
			(obj.sub) = () => ([(this.Emblem()), (this.Brand_text())]);
			return obj;
		}
		Home_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "home"});
			(obj.title) = () => ("Главная");
			return obj;
		}
		Directions_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "directions"});
			(obj.title) = () => ("Направления");
			return obj;
		}
		Consortium_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "consortium"});
			(obj.title) = () => ("Консорциум");
			return obj;
		}
		Contact_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "contact"});
			(obj.title) = () => ("Контакты");
			return obj;
		}
		Links(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Home_link()), 
				(this.Directions_link()), 
				(this.Consortium_link()), 
				(this.Contact_link())
			]);
			return obj;
		}
		cta_uri(){
			return "";
		}
		cta_hint(){
			return "";
		}
		cta_title(){
			return "";
		}
		Cta(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ((this.cta_uri()));
			(obj.uri_toggle) = () => ((this.cta_uri()));
			(obj.hint) = () => ((this.cta_hint()));
			(obj.title) = () => ((this.cta_title()));
			(obj.relation) = () => ("noopener noreferrer");
			return obj;
		}
		Actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Cta())]);
			return obj;
		}
		Wrap(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Brand()), 
				(this.Links()), 
				(this.Actions())
			]);
			return obj;
		}
		page(){
			return "";
		}
		contact(){
			return "rotan";
		}
		sub(){
			return [(this.Wrap())];
		}
	};
	($mol_mem(($.$app_mps_nav.prototype), "Emblem"));
	($mol_mem(($.$app_mps_nav.prototype), "Brand_title"));
	($mol_mem(($.$app_mps_nav.prototype), "Brand_sub"));
	($mol_mem(($.$app_mps_nav.prototype), "Brand_text"));
	($mol_mem(($.$app_mps_nav.prototype), "Brand"));
	($mol_mem(($.$app_mps_nav.prototype), "Home_link"));
	($mol_mem(($.$app_mps_nav.prototype), "Directions_link"));
	($mol_mem(($.$app_mps_nav.prototype), "Consortium_link"));
	($mol_mem(($.$app_mps_nav.prototype), "Contact_link"));
	($mol_mem(($.$app_mps_nav.prototype), "Links"));
	($mol_mem(($.$app_mps_nav.prototype), "Cta"));
	($mol_mem(($.$app_mps_nav.prototype), "Actions"));
	($mol_mem(($.$app_mps_nav.prototype), "Wrap"));


;
"use strict";

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $app_mps_nav extends $.$app_mps_nav {
            cta_uri() {
                return this.contact() === 'korobeinikov'
                    ? 'tel:+74951287750'
                    : 'https://t.me/mospromstroy_bot';
            }
            cta_title() {
                return this.contact() === 'korobeinikov'
                    ? 'Позвонить'
                    : 'Написать в Telegram';
            }
            cta_hint() {
                return this.contact() === 'korobeinikov'
                    ? 'Владимир Коробейников'
                    : '@mospromstroy_bot';
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps_nav.prototype, "cta_uri", null);
        __decorate([
            $mol_mem
        ], $app_mps_nav.prototype, "cta_title", null);
        __decorate([
            $mol_mem
        ], $app_mps_nav.prototype, "cta_hint", null);
        $$.$app_mps_nav = $app_mps_nav;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/nav/nav.view.css", "[app_mps_nav] {\n\tflex: none;\n\tbackground: #0b202b;\n\tcolor: #fff;\n\tz-index: 20;\n\tposition: sticky;\n\ttop: 0;\n}\n\n[app_mps_nav_wrap] {\n\twidth: min(1320px, calc(100% - 48px));\n\tmargin: 0 auto;\n\tmin-height: 84px;\n\talign-items: center;\n\tjustify-content: space-between;\n\tgap: 24px;\n\tflex-wrap: wrap;\n\tpadding: 12px 0;\n}\n\n[app_mps_nav_brand] {\n\talign-items: center;\n\tgap: 14px;\n\ttext-decoration: none;\n\tcolor: #fff;\n\tflex: none;\n}\n\n[app_mps_nav_brand][mol_link_current] {\n\topacity: 1;\n}\n\n[app_mps_nav_emblem] {\n\tdisplay: block;\n\twidth: 60px;\n\theight: 60px;\n\tobject-fit: contain;\n\tflex: none;\n}\n\n[app_mps_nav_brand_text] {\n\tflex-direction: column;\n\tgap: 4px;\n\tjustify-content: center;\n}\n\n[app_mps_nav_brand_title] {\n\tfont-size: 17px;\n\tfont-weight: 750;\n\tletter-spacing: 0.02em;\n\tline-height: 1.2;\n\twhite-space: nowrap;\n}\n\n[app_mps_nav_brand_sub] {\n\tfont-size: 12px;\n\topacity: 0.78;\n\tline-height: 1.3;\n}\n\n[app_mps_nav_links] {\n\talign-items: center;\n\tgap: 18px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_nav_links] > a {\n\tcolor: #d7e2e7;\n\ttext-decoration: none;\n\tfont-size: 16px;\n\tfont-weight: 650;\n\tpadding: 8px 2px;\n\tborder-bottom: 2px solid transparent;\n}\n\n[app_mps_nav_links] > a[mol_link_current] {\n\tcolor: #ffd67a;\n\tborder-bottom-color: #f6c858;\n}\n\n[app_mps_nav_actions] {\n\tflex: none;\n}\n\n[app_mps_nav_cta] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tjustify-content: center;\n\tpadding: 12px 18px;\n\tbackground: #f6c858;\n\tcolor: #142630;\n\tfont-size: 13px;\n\tfont-weight: 800;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n}\n\n/* hover / active — shared in app/mps/mps.view.css */\n\n@media (max-width: 900px) {\n\t[app_mps_nav_wrap] {\n\t\twidth: calc(100% - 32px);\n\t}\n\t[app_mps_nav_brand_sub] {\n\t\tdisplay: none;\n\t}\n}\n\n@media (max-width: 650px) {\n\t[app_mps_nav_links] {\n\t\twidth: 100%;\n\t\tgap: 12px;\n\t}\n\t[app_mps_nav_actions] {\n\t\twidth: 100%;\n\t}\n\t[app_mps_nav_cta] {\n\t\twidth: 100%;\n\t}\n}\n");
})($ || ($ = {}));

;
	($.$app_mps_foot) = class $app_mps_foot extends ($.$mol_view) {
		Claim(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Консорциум МОСПРОМСТРОЙ объединяет компетенции для реализации"]);
			return obj;
		}
		contact_uri(){
			return "";
		}
		contact_title(){
			return "";
		}
		contact_hint(){
			return "";
		}
		Contact(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ((this.contact_uri()));
			(obj.uri_toggle) = () => ((this.contact_uri()));
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ((this.contact_title()));
			(obj.hint) = () => ((this.contact_hint()));
			return obj;
		}
		Phone(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("tel:+74951287750");
			(obj.uri_toggle) = () => ("tel:+74951287750");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("+7 (495) 128-77-50");
			return obj;
		}
		Email(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("mailto:info@mospromstroy.ru");
			(obj.uri_toggle) = () => ("mailto:info@mospromstroy.ru");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("info@mospromstroy.ru");
			return obj;
		}
		Contacts(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Contact()), 
				(this.Phone()), 
				(this.Email())
			]);
			return obj;
		}
		Wrap(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Claim()), (this.Contacts())]);
			return obj;
		}
		Privacy(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "privacy"});
			(obj.title) = () => ("Политика ПДн");
			return obj;
		}
		Cookies(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "cookies"});
			(obj.title) = () => ("Cookie");
			return obj;
		}
		Consent(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "consent"});
			(obj.title) = () => ("Согласие на обработку данных");
			return obj;
		}
		Legal_note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Сайт не собирает аналитику посетителя · хостинг GitHub Pages может фиксировать техническую информацию · иллюстрации могут быть концепт‑визуализациями"]);
			return obj;
		}
		Legal_wrap(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Privacy()), 
				(this.Cookies()), 
				(this.Consent()), 
				(this.Legal_note())
			]);
			return obj;
		}
		Legal(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Legal_wrap())]);
			return obj;
		}
		contact(){
			return "rotan";
		}
		sub(){
			return [(this.Wrap()), (this.Legal())];
		}
	};
	($mol_mem(($.$app_mps_foot.prototype), "Claim"));
	($mol_mem(($.$app_mps_foot.prototype), "Contact"));
	($mol_mem(($.$app_mps_foot.prototype), "Phone"));
	($mol_mem(($.$app_mps_foot.prototype), "Email"));
	($mol_mem(($.$app_mps_foot.prototype), "Contacts"));
	($mol_mem(($.$app_mps_foot.prototype), "Wrap"));
	($mol_mem(($.$app_mps_foot.prototype), "Privacy"));
	($mol_mem(($.$app_mps_foot.prototype), "Cookies"));
	($mol_mem(($.$app_mps_foot.prototype), "Consent"));
	($mol_mem(($.$app_mps_foot.prototype), "Legal_note"));
	($mol_mem(($.$app_mps_foot.prototype), "Legal_wrap"));
	($mol_mem(($.$app_mps_foot.prototype), "Legal"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $app_mps_foot extends $.$app_mps_foot {
            contact_uri() {
                return 'https://t.me/mospromstroy_bot';
            }
            contact_title() {
                return 'Написать в Telegram';
            }
            contact_hint() {
                return this.contact() === 'korobeinikov'
                    ? 'Владимир Коробейников'
                    : '@mospromstroy_bot';
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps_foot.prototype, "contact_uri", null);
        __decorate([
            $mol_mem
        ], $app_mps_foot.prototype, "contact_title", null);
        __decorate([
            $mol_mem
        ], $app_mps_foot.prototype, "contact_hint", null);
        $$.$app_mps_foot = $app_mps_foot;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/foot/foot.view.css", "[app_mps_foot] {\n\tflex: none;\n\tbackground: #0b202b;\n\tcolor: #c9d7dd;\n}\n\n[app_mps_foot_wrap] {\n\twidth: min(1320px, calc(100% - 48px));\n\tmargin: 0 auto;\n\tpadding: 28px 0;\n\tjustify-content: space-between;\n\talign-items: center;\n\tgap: 18px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_foot_claim] {\n\tfont-weight: 700;\n\tcolor: #fff;\n\tmax-width: 52rem;\n\tline-height: 1.45;\n}\n\n[app_mps_foot_contacts] {\n\tgap: 16px;\n\tflex-wrap: wrap;\n\talign-items: center;\n}\n\n[app_mps_foot_phone],\n[app_mps_foot_email],\n[app_mps_foot_contact] {\n\tcolor: #ffd67a;\n\ttext-decoration: none;\n\tfont-weight: 650;\n}\n\n[app_mps_foot_legal] {\n\tflex: none;\n\tborder-top: 1px solid rgba(201, 215, 221, 0.18);\n\tbackground: #081820;\n}\n\n[app_mps_foot_legal_wrap] {\n\twidth: min(1320px, calc(100% - 48px));\n\tmargin: 0 auto;\n\tpadding: 14px 0 22px;\n\tgap: 14px 22px;\n\tflex-wrap: wrap;\n\talign-items: baseline;\n}\n\n[app_mps_foot_privacy],\n[app_mps_foot_cookies],\n[app_mps_foot_consent] {\n\tcolor: #9eb4bd;\n\ttext-decoration: none;\n\tfont-size: 0.92rem;\n\tfont-weight: 550;\n}\n\n[app_mps_foot_legal_note] {\n\tflex: 1 1 16rem;\n\tcolor: #7f97a2;\n\tfont-size: 0.84rem;\n\tline-height: 1.4;\n}\n\n/* hover / active — shared in app/mps/mps.view.css */\n\n@media (max-width: 650px) {\n\t[app_mps_foot_wrap],\n\t[app_mps_foot_legal_wrap] {\n\t\twidth: calc(100% - 32px);\n\t\tflex-direction: column;\n\t\talign-items: flex-start;\n\t}\n}\n");
})($ || ($ = {}));

;
	($.$app_mps_home) = class $app_mps_home extends ($.$mol_view) {
		Hero_image(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/industrial-hub.webp");
			(obj.title) = () => ("Концепт‑визуализация промышленно-логистического комплекса (не фото готового объекта)");
			(obj.loading) = () => ("eager");
			return obj;
		}
		Hero_shade(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Hero_line(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Hero_overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Hero_line()), " КОНСОРЦИУМ «МОСПРОМСТРОЙ»"]);
			return obj;
		}
		Hero_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h1");
			(obj.sub) = () => (["Вместе мы создаём то, что меняет мир!"]);
			return obj;
		}
		Hero_lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Консорциум «МОСПРОМСТРОЙ» объединяет компетенции строительных, проектных, инженерных, инжиниринговых и производственных компаний для реализации совместных проектов и развития территорий России. Расскажите о задаче — начнём с предметного разговора."]);
			return obj;
		}
		Discuss(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "contact"});
			(obj.title) = () => ("Обсудить проект ↗");
			return obj;
		}
		Join(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "join"});
			(obj.title) = () => ("Представить компанию ↗");
			return obj;
		}
		Hero_actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Discuss()), (this.Join())]);
			return obj;
		}
		Hero_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Hero_overline()), 
				(this.Hero_title()), 
				(this.Hero_lead()), 
				(this.Hero_actions())
			]);
			return obj;
		}
		Hero_edge(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Hero(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Hero_image()), 
				(this.Hero_shade()), 
				(this.Hero_body()), 
				(this.Hero_edge())
			]);
			return obj;
		}
		Future_image(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/settlement-circle-svetlana.webp");
			(obj.title) = () => ("Концептуальная схема организации связей поселения (иллюстрация идеи)");
			return obj;
		}
		Future_visual(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Future_image())]);
			return obj;
		}
		Future_overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["ТЕРРИТОРИИ · СООБЩЕСТВО · КООПЕРАЦИЯ · СОЗИДАНИЕ"]);
			return obj;
		}
		Future_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Будущее, в котором хочется жить."]);
			return obj;
		}
		Future_lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Концепция сети современных поселений, объединяющая преимущества города, возможности сельских территорий и силу сообщества."]);
			return obj;
		}
		Future_partner(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Международный потребительский кооператив социальных инициатив «ТройкаГрад»"]);
			return obj;
		}
		Future_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "future-settlements"});
			(obj.title) = () => ("Познакомиться с концепцией и участниками ↗");
			return obj;
		}
		Future_copy(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Future_overline()), 
				(this.Future_title()), 
				(this.Future_lead()), 
				(this.Future_partner()), 
				(this.Future_link())
			]);
			return obj;
		}
		Future_grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Future_visual()), (this.Future_copy())]);
			return obj;
		}
		Future(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Future_grid())]);
			return obj;
		}
		Feature_image(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/home-winter-light.webp");
			(obj.title) = () => ("Архитектурная концепция загородного дома — визуализация, не фото готового объекта");
			return obj;
		}
		Feature_label(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["ВИЗУАЛИЗАЦИЯ · КОНЦЕПЦИЯ"]);
			return obj;
		}
		Feature_picture(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Feature_image()), (this.Feature_label())]);
			return obj;
		}
		Feature_overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["АРХИТЕКТУРА И СРЕДА"]);
			return obj;
		}
		Feature_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Пространства, которые хочется создавать."]);
			return obj;
		}
		Feature_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Индивидуальная архитектура, продуманная инженерия и внимание к жизни людей — от первого замысла до обсуждения реализации."]);
			return obj;
		}
		Feature_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "dream-home"});
			(obj.title) = () => ("Исследовать «Дом твоей мечты» ↗");
			return obj;
		}
		Feature_copy(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Feature_overline()), 
				(this.Feature_title()), 
				(this.Feature_text()), 
				(this.Feature_link())
			]);
			return obj;
		}
		Feature_grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Feature_picture()), (this.Feature_copy())]);
			return obj;
		}
		Feature(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Feature_grid())]);
			return obj;
		}
		Directions_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Направления взаимодействия"]);
			return obj;
		}
		Directions_titles(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Directions_title())]);
			return obj;
		}
		Directions_note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["От строительства и инженерных измерений до снабжения и дизайна — выбирайте профиль задачи."]);
			return obj;
		}
		Directions_head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Directions_titles()), (this.Directions_note())]);
			return obj;
		}
		Service_build_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/industrial-factory.webp");
			(obj.title) = () => ("Концепт‑визуализация промышленного здания (не фото готового объекта)");
			return obj;
		}
		Service_build_scrim(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Service_build_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["01 / СТРОИТЕЛЬСТВО"]);
			return obj;
		}
		Service_build_name(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => (["Строительство"]);
			return obj;
		}
		Service_build_desc(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Дома, промышленные, коммерческие и быстровозводимые здания"]);
			return obj;
		}
		Service_build_content(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Service_build_num()), 
				(this.Service_build_name()), 
				(this.Service_build_desc())
			]);
			return obj;
		}
		Service_build(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "construction"});
			(obj.sub) = () => ([
				(this.Service_build_img()), 
				(this.Service_build_scrim()), 
				(this.Service_build_content())
			]);
			return obj;
		}
		Service_prep_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/demolition-preparation.webp");
			(obj.title) = () => ("Здание, подготовленное к демонтажу");
			return obj;
		}
		Service_prep_scrim(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Service_prep_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["02 / ПОДГОТОВКА И ОБЕСПЕЧЕНИЕ"]);
			return obj;
		}
		Service_prep_name(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => (["Подготовка и обеспечение"]);
			return obj;
		}
		Service_prep_desc(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Демонтаж, бетон, поставки и комплектация"]);
			return obj;
		}
		Service_prep_content(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Service_prep_num()), 
				(this.Service_prep_name()), 
				(this.Service_prep_desc())
			]);
			return obj;
		}
		Service_prep(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "directions"});
			(obj.sub) = () => ([
				(this.Service_prep_img()), 
				(this.Service_prep_scrim()), 
				(this.Service_prep_content())
			]);
			return obj;
		}
		Service_design_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/drone-scan.webp");
			(obj.title) = () => ("Визуализация цифрового обследования территории беспилотником");
			return obj;
		}
		Service_design_scrim(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Service_design_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["03 / ПРОЕКТИРОВАНИЕ"]);
			return obj;
		}
		Service_design_name(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => (["Проектирование и визуализация"]);
			return obj;
		}
		Service_design_desc(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["3D-сканирование, геодезия, инженерные и инжиниринговые решения, макеты"]);
			return obj;
		}
		Service_design_content(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Service_design_num()), 
				(this.Service_design_name()), 
				(this.Service_design_desc())
			]);
			return obj;
		}
		Service_design(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "directions"});
			(obj.sub) = () => ([
				(this.Service_design_img()), 
				(this.Service_design_scrim()), 
				(this.Service_design_content())
			]);
			return obj;
		}
		Service_interior_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/interior-lounge.webp");
			(obj.title) = () => ("Концепт интерьера — визуализация пространства");
			return obj;
		}
		Service_interior_scrim(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Service_interior_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["04 / ДИЗАЙН"]);
			return obj;
		}
		Service_interior_name(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => (["Дизайн помещений"]);
			return obj;
		}
		Service_interior_desc(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Частные и коммерческие интерьеры"]);
			return obj;
		}
		Service_interior_content(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Service_interior_num()), 
				(this.Service_interior_name()), 
				(this.Service_interior_desc())
			]);
			return obj;
		}
		Service_interior(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "interior-design"});
			(obj.sub) = () => ([
				(this.Service_interior_img()), 
				(this.Service_interior_scrim()), 
				(this.Service_interior_content())
			]);
			return obj;
		}
		Service_grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Service_build()), 
				(this.Service_prep()), 
				(this.Service_design()), 
				(this.Service_interior())
			]);
			return obj;
		}
		Directions_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Directions_head()), (this.Service_grid())]);
			return obj;
		}
		Directions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Directions_box())]);
			return obj;
		}
		Path_overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["СОТРУДНИЧЕСТВО"]);
			return obj;
		}
		Path_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["От запроса до договора — понятные этапы"]);
			return obj;
		}
		Path_titles(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Path_overline()), (this.Path_title())]);
			return obj;
		}
		Path_note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Простой маршрут от первого разговора к согласованному формату работы."]);
			return obj;
		}
		Path_head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Path_titles()), (this.Path_note())]);
			return obj;
		}
		Step1_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["01"]);
			return obj;
		}
		Step1_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Разбираемся в задаче"]);
			return obj;
		}
		Step1_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Вы рассказываете о назначении объекта, площадке, сроках и исходных данных."]);
			return obj;
		}
		Step1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Step1_num()), 
				(this.Step1_title()), 
				(this.Step1_text())
			]);
			return obj;
		}
		Step2_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["02"]);
			return obj;
		}
		Step2_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Готовим решение"]);
			return obj;
		}
		Step2_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Определяем состав работ, необходимые компетенции и следующий этап подготовки предложения."]);
			return obj;
		}
		Step2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Step2_num()), 
				(this.Step2_title()), 
				(this.Step2_text())
			]);
			return obj;
		}
		Step3_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["03"]);
			return obj;
		}
		Step3_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Согласуем договор"]);
			return obj;
		}
		Step3_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Согласуем состав работ, этапы, цену, сроки и ответственность в договоре."]);
			return obj;
		}
		Step3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Step3_num()), 
				(this.Step3_title()), 
				(this.Step3_text())
			]);
			return obj;
		}
		Steps(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Step1()), 
				(this.Step2()), 
				(this.Step3())
			]);
			return obj;
		}
		Path_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Path_head()), (this.Steps())]);
			return obj;
		}
		Path(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Path_box())]);
			return obj;
		}
		Final_overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["СЛЕДУЮЩИЙ ШАГ"]);
			return obj;
		}
		Final_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Начнём с вашей задачи."]);
			return obj;
		}
		Final_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Кратко опишите задачу — подскажем, какие данные нужны для следующего шага. Для первого обращения достаточно нескольких фактов об объекте."]);
			return obj;
		}
		Final_copy(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Final_overline()), 
				(this.Final_title()), 
				(this.Final_text())
			]);
			return obj;
		}
		Final_discuss(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "contact"});
			(obj.title) = () => ("Перейти к обсуждению проекта ↗");
			return obj;
		}
		Final_actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Final_discuss())]);
			return obj;
		}
		Final_grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Final_copy()), (this.Final_actions())]);
			return obj;
		}
		Final(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Final_grid())]);
			return obj;
		}
		sub(){
			return [
				(this.Hero()), 
				(this.Future()), 
				(this.Feature()), 
				(this.Directions()), 
				(this.Path()), 
				(this.Final())
			];
		}
	};
	($mol_mem(($.$app_mps_home.prototype), "Hero_image"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_shade"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_line"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_overline"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_title"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_lead"));
	($mol_mem(($.$app_mps_home.prototype), "Discuss"));
	($mol_mem(($.$app_mps_home.prototype), "Join"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_actions"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_body"));
	($mol_mem(($.$app_mps_home.prototype), "Hero_edge"));
	($mol_mem(($.$app_mps_home.prototype), "Hero"));
	($mol_mem(($.$app_mps_home.prototype), "Future_image"));
	($mol_mem(($.$app_mps_home.prototype), "Future_visual"));
	($mol_mem(($.$app_mps_home.prototype), "Future_overline"));
	($mol_mem(($.$app_mps_home.prototype), "Future_title"));
	($mol_mem(($.$app_mps_home.prototype), "Future_lead"));
	($mol_mem(($.$app_mps_home.prototype), "Future_partner"));
	($mol_mem(($.$app_mps_home.prototype), "Future_link"));
	($mol_mem(($.$app_mps_home.prototype), "Future_copy"));
	($mol_mem(($.$app_mps_home.prototype), "Future_grid"));
	($mol_mem(($.$app_mps_home.prototype), "Future"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_image"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_label"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_picture"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_overline"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_title"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_text"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_link"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_copy"));
	($mol_mem(($.$app_mps_home.prototype), "Feature_grid"));
	($mol_mem(($.$app_mps_home.prototype), "Feature"));
	($mol_mem(($.$app_mps_home.prototype), "Directions_title"));
	($mol_mem(($.$app_mps_home.prototype), "Directions_titles"));
	($mol_mem(($.$app_mps_home.prototype), "Directions_note"));
	($mol_mem(($.$app_mps_home.prototype), "Directions_head"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build_img"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build_scrim"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build_num"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build_name"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build_desc"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build_content"));
	($mol_mem(($.$app_mps_home.prototype), "Service_build"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep_img"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep_scrim"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep_num"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep_name"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep_desc"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep_content"));
	($mol_mem(($.$app_mps_home.prototype), "Service_prep"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design_img"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design_scrim"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design_num"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design_name"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design_desc"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design_content"));
	($mol_mem(($.$app_mps_home.prototype), "Service_design"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior_img"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior_scrim"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior_num"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior_name"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior_desc"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior_content"));
	($mol_mem(($.$app_mps_home.prototype), "Service_interior"));
	($mol_mem(($.$app_mps_home.prototype), "Service_grid"));
	($mol_mem(($.$app_mps_home.prototype), "Directions_box"));
	($mol_mem(($.$app_mps_home.prototype), "Directions"));
	($mol_mem(($.$app_mps_home.prototype), "Path_overline"));
	($mol_mem(($.$app_mps_home.prototype), "Path_title"));
	($mol_mem(($.$app_mps_home.prototype), "Path_titles"));
	($mol_mem(($.$app_mps_home.prototype), "Path_note"));
	($mol_mem(($.$app_mps_home.prototype), "Path_head"));
	($mol_mem(($.$app_mps_home.prototype), "Step1_num"));
	($mol_mem(($.$app_mps_home.prototype), "Step1_title"));
	($mol_mem(($.$app_mps_home.prototype), "Step1_text"));
	($mol_mem(($.$app_mps_home.prototype), "Step1"));
	($mol_mem(($.$app_mps_home.prototype), "Step2_num"));
	($mol_mem(($.$app_mps_home.prototype), "Step2_title"));
	($mol_mem(($.$app_mps_home.prototype), "Step2_text"));
	($mol_mem(($.$app_mps_home.prototype), "Step2"));
	($mol_mem(($.$app_mps_home.prototype), "Step3_num"));
	($mol_mem(($.$app_mps_home.prototype), "Step3_title"));
	($mol_mem(($.$app_mps_home.prototype), "Step3_text"));
	($mol_mem(($.$app_mps_home.prototype), "Step3"));
	($mol_mem(($.$app_mps_home.prototype), "Steps"));
	($mol_mem(($.$app_mps_home.prototype), "Path_box"));
	($mol_mem(($.$app_mps_home.prototype), "Path"));
	($mol_mem(($.$app_mps_home.prototype), "Final_overline"));
	($mol_mem(($.$app_mps_home.prototype), "Final_title"));
	($mol_mem(($.$app_mps_home.prototype), "Final_text"));
	($mol_mem(($.$app_mps_home.prototype), "Final_copy"));
	($mol_mem(($.$app_mps_home.prototype), "Final_discuss"));
	($mol_mem(($.$app_mps_home.prototype), "Final_actions"));
	($mol_mem(($.$app_mps_home.prototype), "Final_grid"));
	($mol_mem(($.$app_mps_home.prototype), "Final"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/home/home.view.css", "[app_mps_home] {\n\tflex-direction: column;\n\twidth: 100%;\n\toverflow: hidden;\n}\n\n[app_mps_home_hero],\n[app_mps_home_future],\n[app_mps_home_feature],\n[app_mps_home_directions],\n[app_mps_home_path],\n[app_mps_home_final] {\n\tflex-direction: column;\n\twidth: 100%;\n\tposition: relative;\n}\n\n[app_mps_home_hero_body],\n[app_mps_home_future_grid],\n[app_mps_home_feature_grid],\n[app_mps_home_directions_box],\n[app_mps_home_path_box],\n[app_mps_home_final_grid] {\n\twidth: min(1320px, calc(100% - 104px));\n\tmargin: 0 auto;\n}\n\n[app_mps_home_hero] {\n\tmin-height: 640px;\n\talign-items: center;\n\tjustify-content: center;\n\tcolor: #fff;\n\tbackground: #0b2636;\n\tisolation: isolate;\n}\n\n[app_mps_home_hero_image],\n[app_mps_home_hero_shade] {\n\tposition: absolute;\n\tinset: 0;\n\twidth: 100%;\n\theight: 100%;\n}\n\n[app_mps_home_hero_image] {\n\tobject-fit: cover;\n\tobject-position: center;\n\tz-index: -2;\n}\n\n[app_mps_home_hero_shade] {\n\tz-index: -1;\n\tbackground:\n\t\tlinear-gradient(90deg, #051723f5 0%, #061a28e0 34%, #071a2766 76%, #071a2740 100%),\n\t\tlinear-gradient(0deg, #03111c99, transparent 48%);\n}\n\n[app_mps_home_hero_body] {\n\tflex-direction: column;\n\tpadding: 112px 0 83px;\n\tposition: relative;\n\tz-index: 1;\n\tgap: 0;\n}\n\n[app_mps_home_hero_overline],\n[app_mps_home_future_overline],\n[app_mps_home_feature_overline],\n[app_mps_home_path_overline],\n[app_mps_home_final_overline] {\n\tfont-size: 17px;\n\tletter-spacing: 0.1em;\n\tfont-weight: 800;\n\tcolor: #a17b28;\n\tline-height: 1.4;\n\tmargin: 0 0 20px;\n\talign-items: center;\n\tgap: 11px;\n}\n\n[app_mps_home_hero_overline],\n[app_mps_home_final_overline] {\n\tcolor: #ffd67a;\n}\n\n[app_mps_home_hero_line] {\n\twidth: 27px;\n\theight: 2px;\n\tbackground: #ffd67a;\n\tflex: none;\n}\n\n[app_mps_home_hero_title] {\n\tmax-width: 950px;\n\tcolor: #fff;\n\tfont-size: clamp(48px, 5.4vw, 83px);\n\tfont-weight: 750;\n\tletter-spacing: -0.058em;\n\tline-height: 1.075;\n\tmargin: 0 0 26px;\n}\n\n[app_mps_home_hero_lead] {\n\tmax-width: 620px;\n\tcolor: #ebf2f4;\n\tfont-size: clamp(18px, 1.4vw, 21px);\n\tline-height: 1.65;\n\tmargin: 0 0 30px;\n}\n\n[app_mps_home_hero_actions],\n[app_mps_home_final_actions] {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tgap: 14px;\n}\n\n[app_mps_home_discuss],\n[app_mps_home_final_discuss] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tjustify-content: center;\n\tgap: 12px;\n\tpadding: 18px 25px;\n\tmin-height: 58px;\n\tfont-weight: 800;\n\tfont-size: 15px;\n\tline-height: 1.2;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n\tbackground: #f6c858;\n\tcolor: #142630;\n}\n\n[app_mps_home_join] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tjustify-content: center;\n\tgap: 12px;\n\tpadding: 18px 25px;\n\tmin-height: 58px;\n\tfont-weight: 800;\n\tfont-size: 15px;\n\tline-height: 1.2;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n\tborder: 1px solid #ffffff9c;\n\tcolor: #fff;\n\tbackground: #ffffff0a;\n}\n\n[app_mps_home_hero_edge] {\n\tposition: absolute;\n\tbottom: 0;\n\tright: 0;\n\twidth: 18%;\n\theight: 5px;\n\tbackground: #f6c858;\n}\n\n[app_mps_home_future] {\n\tbackground: #fff;\n\tpadding: 84px 0;\n}\n\n[app_mps_home_future_grid],\n[app_mps_home_feature_grid] {\n\tdisplay: grid;\n\tgrid-template-columns: 1.05fr 0.95fr;\n\tgap: 64px;\n\talign-items: center;\n}\n\n[app_mps_home_future_visual] {\n\toverflow: hidden;\n\tborder-radius: 6px;\n\tmin-height: 360px;\n}\n\n[app_mps_home_future_image],\n[app_mps_home_feature_image] {\n\twidth: 100%;\n\theight: 100%;\n\tobject-fit: cover;\n}\n\n[app_mps_home_future_copy],\n[app_mps_home_feature_copy],\n[app_mps_home_final_copy] {\n\tflex-direction: column;\n}\n\n[app_mps_home_future_title],\n[app_mps_home_feature_title],\n[app_mps_home_directions_title],\n[app_mps_home_path_title] {\n\tmargin: 0;\n\tcolor: #102635;\n\tletter-spacing: -0.045em;\n\tfont-weight: 750;\n\tline-height: 1.14;\n\tfont-size: clamp(33px, 3.2vw, 50px);\n}\n\n[app_mps_home_future_lead],\n[app_mps_home_feature_text] {\n\tfont-size: 19px;\n\tcolor: #465760;\n\tline-height: 1.75;\n\tmargin: 22px 0;\n}\n\n[app_mps_home_future_partner] {\n\tcolor: #65757a;\n\tfont-size: 15px;\n\tmargin: 0 0 22px;\n}\n\n[app_mps_home_future_link],\n[app_mps_home_feature_link] {\n\tdisplay: inline-block;\n\tcolor: #173241;\n\tfont-size: 15px;\n\tfont-weight: 800;\n\tborder-bottom: 2px solid #dbb056;\n\tpadding-bottom: 7px;\n\ttext-decoration: none;\n\talign-self: flex-start;\n}\n\n[app_mps_home_feature] {\n\tbackground: #fff;\n\tpadding: 40px 0 94px;\n}\n\n[app_mps_home_feature_picture] {\n\tposition: relative;\n\theight: 440px;\n\tborder-radius: 6px;\n\toverflow: hidden;\n}\n\n[app_mps_home_feature_label] {\n\tposition: absolute;\n\tbottom: 17px;\n\tleft: 17px;\n\tbackground: #0b202bc9;\n\tcolor: white;\n\tpadding: 9px 12px;\n\tletter-spacing: 0.1em;\n\tfont-size: 10px;\n}\n\n[app_mps_home_directions] {\n\tpadding: 85px 0 96px;\n\tbackground: #f3f4f1;\n}\n\n[app_mps_home_directions_box],\n[app_mps_home_path_box] {\n\tflex-direction: column;\n\tgap: 32px;\n}\n\n[app_mps_home_directions_head],\n[app_mps_home_path_head] {\n\tjustify-content: space-between;\n\tgap: 45px;\n\talign-items: end;\n}\n\n[app_mps_home_directions_titles],\n[app_mps_home_path_titles] {\n\tflex-direction: column;\n}\n\n[app_mps_home_directions_note],\n[app_mps_home_path_note] {\n\tmax-width: 385px;\n\tcolor: #65757a;\n\tfont-size: 16px;\n\tline-height: 1.65;\n}\n\n[app_mps_home_service_grid] {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(2, minmax(0, 1fr));\n\tgap: 16px;\n}\n\n[app_mps_home_service_build],\n[app_mps_home_service_prep],\n[app_mps_home_service_design],\n[app_mps_home_service_interior] {\n\theight: 310px;\n\toverflow: hidden;\n\tposition: relative;\n\tbackground: #183340;\n\tborder-radius: 7px;\n\tcolor: #fff;\n\tisolation: isolate;\n\ttext-decoration: none;\n}\n\n[app_mps_home_service_build_img],\n[app_mps_home_service_prep_img],\n[app_mps_home_service_design_img],\n[app_mps_home_service_interior_img] {\n\twidth: 100%;\n\theight: 100%;\n\tobject-fit: cover;\n\tposition: absolute;\n\tinset: 0;\n\tz-index: -2;\n\ttransition: transform 0.45s;\n}\n\n[app_mps_home_service_build]:hover [app_mps_home_service_build_img],\n[app_mps_home_service_prep]:hover [app_mps_home_service_prep_img],\n[app_mps_home_service_design]:hover [app_mps_home_service_design_img],\n[app_mps_home_service_interior]:hover [app_mps_home_service_interior_img] {\n\ttransform: scale(1.055);\n}\n\n[app_mps_home_service_build_scrim],\n[app_mps_home_service_prep_scrim],\n[app_mps_home_service_design_scrim],\n[app_mps_home_service_interior_scrim] {\n\tposition: absolute;\n\tinset: 0;\n\tz-index: -1;\n\tbackground: linear-gradient(0deg, #05151ff5 0%, #06151f9e 37%, #04111a05 80%);\n}\n\n[app_mps_home_service_build_content],\n[app_mps_home_service_prep_content],\n[app_mps_home_service_design_content],\n[app_mps_home_service_interior_content] {\n\tposition: absolute;\n\tbottom: 24px;\n\tleft: 24px;\n\tright: 24px;\n\tflex-direction: column;\n\tgap: 9px;\n}\n\n[app_mps_home_service_build_num],\n[app_mps_home_service_prep_num],\n[app_mps_home_service_design_num],\n[app_mps_home_service_interior_num] {\n\tfont-size: 10px;\n\tletter-spacing: 0.13em;\n\tfont-weight: 800;\n\tcolor: #ffdd88;\n}\n\n[app_mps_home_service_build_name],\n[app_mps_home_service_prep_name],\n[app_mps_home_service_design_name],\n[app_mps_home_service_interior_name] {\n\tfont-size: clamp(19px, 1.65vw, 26px);\n\tline-height: 1.18;\n\tcolor: #fff;\n\tletter-spacing: -0.025em;\n}\n\n[app_mps_home_service_build_desc],\n[app_mps_home_service_prep_desc],\n[app_mps_home_service_design_desc],\n[app_mps_home_service_interior_desc] {\n\tfont-size: 13px;\n\tcolor: #e6eded;\n\tline-height: 1.45;\n}\n\n[app_mps_home_path] {\n\tpadding: 86px 0 99px;\n\tbackground: #f3f4f1;\n}\n\n[app_mps_home_steps] {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(3, minmax(0, 1fr));\n\tgap: 16px;\n}\n\n[app_mps_home_step1],\n[app_mps_home_step2],\n[app_mps_home_step3] {\n\tflex-direction: column;\n\tpadding: 30px 31px;\n\tbackground: #fff;\n\tborder-top: 3px solid #d4ac50;\n\tmin-height: 216px;\n\tgap: 0;\n}\n\n[app_mps_home_step1_num],\n[app_mps_home_step2_num],\n[app_mps_home_step3_num] {\n\tfont-size: 15px;\n\tfont-weight: 800;\n\tcolor: #ae842a;\n}\n\n[app_mps_home_step1_title],\n[app_mps_home_step2_title],\n[app_mps_home_step3_title] {\n\tfont-size: 21px;\n\tcolor: #102635;\n\tmargin: 18px 0 11px;\n\tletter-spacing: -0.02em;\n}\n\n[app_mps_home_step1_text],\n[app_mps_home_step2_text],\n[app_mps_home_step3_text] {\n\tfont-size: 15px;\n\tcolor: #687980;\n\tline-height: 1.65;\n}\n\n[app_mps_home_final] {\n\tbackground: #0d2735;\n\tcolor: white;\n\tpadding: 68px 0 74px;\n}\n\n[app_mps_home_final_grid] {\n\tdisplay: grid;\n\tgrid-template-columns: minmax(0, 1.45fr) minmax(220px, 0.55fr);\n\tgap: 48px;\n\talign-items: center;\n}\n\n[app_mps_home_final_title] {\n\tcolor: #fff !important;\n\tfont-size: clamp(34px, 3.5vw, 54px);\n\tletter-spacing: -0.045em;\n\tfont-weight: 750;\n\tline-height: 1.14;\n\tmargin: 0;\n\tmax-width: 760px;\n}\n\n[app_mps_home_final_text] {\n\tfont-size: 18px;\n\tcolor: #b9cdd6;\n\tline-height: 1.6;\n\tmax-width: 520px;\n\tmargin: 23px 0 0;\n}\n\n[app_mps_home_final_actions] {\n\tjustify-content: flex-end;\n}\n\n[app_mps_home_final_discuss] {\n\tmax-width: 340px;\n\twidth: 100%;\n\ttext-align: center;\n}\n\n@media (max-width: 1100px) {\n\t[app_mps_home_hero_body],\n\t[app_mps_home_future_grid],\n\t[app_mps_home_feature_grid],\n\t[app_mps_home_directions_box],\n\t[app_mps_home_path_box],\n\t[app_mps_home_final_grid] {\n\t\twidth: min(100% - 64px, 1320px);\n\t}\n}\n\n@media (max-width: 950px) {\n\t[app_mps_home_future_grid],\n\t[app_mps_home_feature_grid],\n\t[app_mps_home_final_grid] {\n\t\tgrid-template-columns: 1fr;\n\t\tgap: 28px;\n\t}\n\t[app_mps_home_feature_picture] {\n\t\theight: 320px;\n\t}\n\t[app_mps_home_final_actions] {\n\t\tjustify-content: flex-start;\n\t}\n\t[app_mps_home_directions_head],\n\t[app_mps_home_path_head] {\n\t\tflex-direction: column;\n\t\talign-items: flex-start;\n\t\tgap: 12px;\n\t}\n}\n\n@media (max-width: 650px) {\n\t[app_mps_home_hero] {\n\t\tmin-height: 620px;\n\t}\n\t[app_mps_home_hero_body],\n\t[app_mps_home_future_grid],\n\t[app_mps_home_feature_grid],\n\t[app_mps_home_directions_box],\n\t[app_mps_home_path_box],\n\t[app_mps_home_final_grid] {\n\t\twidth: calc(100% - 36px);\n\t}\n\t[app_mps_home_hero_body] {\n\t\tpadding: 67px 0 43px;\n\t}\n\t[app_mps_home_hero_title] {\n\t\tfont-size: clamp(41px, 10.5vw, 58px);\n\t}\n\t[app_mps_home_hero_actions] {\n\t\tflex-direction: column;\n\t}\n\t[app_mps_home_discuss],\n\t[app_mps_home_join],\n\t[app_mps_home_final_discuss] {\n\t\twidth: 100%;\n\t\tmax-width: none;\n\t}\n\t[app_mps_home_service_grid],\n\t[app_mps_home_steps] {\n\t\tgrid-template-columns: 1fr;\n\t}\n\t[app_mps_home_future],\n\t[app_mps_home_feature],\n\t[app_mps_home_directions],\n\t[app_mps_home_path] {\n\t\tpadding: 58px 0;\n\t}\n\t[app_mps_home_final] {\n\t\tpadding: 56px 0;\n\t}\n}\n\n@media (prefers-reduced-motion: reduce) {\n\t[app_mps_home_service_build_img],\n\t[app_mps_home_service_prep_img],\n\t[app_mps_home_service_design_img],\n\t[app_mps_home_service_interior_img] {\n\t\ttransition: none;\n\t}\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$app_mps_directions) = class $app_mps_directions extends ($.$mol_view) {
		Eyebrow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["МОСПРОМСТРОЙ · строительный консорциум"]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h1");
			(obj.sub) = () => (["Строительство, проектирование, инжиниринг и комплексные решения"]);
			return obj;
		}
		Lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Выберите направление и расскажите о задаче. Под конкретный проект МОСПРОМСТРОЙ объединяет строительные, проектные, инженерные, инжиниринговые и производственные компетенции."]);
			return obj;
		}
		Discuss(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "contact"});
			(obj.title) = () => ("Обсудить проект ↗");
			return obj;
		}
		Telegram(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("https://t.me/mospromstroy_bot");
			(obj.uri_toggle) = () => ("https://t.me/mospromstroy_bot");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("Написать в Telegram");
			return obj;
		}
		Actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Discuss()), (this.Telegram())]);
			return obj;
		}
		Head_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Eyebrow()), 
				(this.Title()), 
				(this.Lead()), 
				(this.Actions())
			]);
			return obj;
		}
		Head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Head_box())]);
			return obj;
		}
		Jump_intro(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Четыре направления. Каждая услуга ведёт на подробную страницу."]);
			return obj;
		}
		Jump_build(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("#construction");
			(obj.uri_toggle) = () => ("#construction");
			(obj.title) = () => ("Строительство");
			return obj;
		}
		Jump_prep(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("#preparation");
			(obj.uri_toggle) = () => ("#preparation");
			(obj.title) = () => ("Подготовка и обеспечение");
			return obj;
		}
		Jump_eng(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("#design-engineering");
			(obj.uri_toggle) = () => ("#design-engineering");
			(obj.title) = () => ("Проектирование и измерения");
			return obj;
		}
		Jump_int(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("#interiors");
			(obj.uri_toggle) = () => ("#interiors");
			(obj.title) = () => ("Дизайн помещений");
			return obj;
		}
		Jumps(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Jump_build()), 
				(this.Jump_prep()), 
				(this.Jump_eng()), 
				(this.Jump_int())
			]);
			return obj;
		}
		Jump_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Jump_intro()), (this.Jumps())]);
			return obj;
		}
		Jump(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Jump_box())]);
			return obj;
		}
		Build_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["01"]);
			return obj;
		}
		Build_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Строительство"]);
			return obj;
		}
		Build_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Четыре специализации для частных, промышленных и коммерческих объектов."]);
			return obj;
		}
		Build_titles(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Build_title()), (this.Build_text())]);
			return obj;
		}
		Build_head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Build_num()), (this.Build_titles())]);
			return obj;
		}
		Card_fast_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/fast-finished-hangar.webp");
			(obj.title) = () => ("Концепт‑визуализация быстровозводимого здания");
			return obj;
		}
		Card_fast_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Быстровозводимые здания"]);
			return obj;
		}
		Card_fast_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Ангары, склады и корпуса из металлоконструкций."]);
			return obj;
		}
		Card_fast_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_fast_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_fast_title()), 
				(this.Card_fast_text()), 
				(this.Card_fast_more())
			]);
			return obj;
		}
		Card_fast(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "fast-buildings"});
			(obj.sub) = () => ([(this.Card_fast_img()), (this.Card_fast_body())]);
			return obj;
		}
		Card_home_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/home-river.webp");
			(obj.title) = () => ("Архитектурная визуализация загородного дома (концепт)");
			return obj;
		}
		Card_home_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Дом твоей мечты"]);
			return obj;
		}
		Card_home_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Загородные дома, коттеджи и индивидуальная архитектура."]);
			return obj;
		}
		Card_home_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_home_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_home_title()), 
				(this.Card_home_text()), 
				(this.Card_home_more())
			]);
			return obj;
		}
		Card_home(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "dream-home"});
			(obj.sub) = () => ([(this.Card_home_img()), (this.Card_home_body())]);
			return obj;
		}
		Card_ind_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/industrial-logistics-new.webp");
			(obj.title) = () => ("Концепт‑визуализация промышленного корпуса");
			return obj;
		}
		Card_ind_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Промышленное строительство и генподряд"]);
			return obj;
		}
		Card_ind_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Цеха, производственные и логистические объекты."]);
			return obj;
		}
		Card_ind_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_ind_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_ind_title()), 
				(this.Card_ind_text()), 
				(this.Card_ind_more())
			]);
			return obj;
		}
		Card_ind(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "industrial"});
			(obj.sub) = () => ([(this.Card_ind_img()), (this.Card_ind_body())]);
			return obj;
		}
		Card_com_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/commercial-cover-office-russia-flag.webp");
			(obj.title) = () => ("Концепт‑визуализация коммерческого комплекса");
			return obj;
		}
		Card_com_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Коммерческое строительство"]);
			return obj;
		}
		Card_com_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Гостиницы, кафе, рестораны, магазины, бани и СПА."]);
			return obj;
		}
		Card_com_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_com_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_com_title()), 
				(this.Card_com_text()), 
				(this.Card_com_more())
			]);
			return obj;
		}
		Card_com(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "commercial"});
			(obj.sub) = () => ([(this.Card_com_img()), (this.Card_com_body())]);
			return obj;
		}
		Build_cards(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_fast()), 
				(this.Card_home()), 
				(this.Card_ind()), 
				(this.Card_com())
			]);
			return obj;
		}
		Build_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Build_head()), (this.Build_cards())]);
			return obj;
		}
		Build(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({...(this.$.$mol_view.prototype.attr.call(obj)), "id": "construction"});
			(obj.sub) = () => ([(this.Build_box())]);
			return obj;
		}
		Prep_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["02"]);
			return obj;
		}
		Prep_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Подготовка и обеспечение строительства"]);
			return obj;
		}
		Prep_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Площадка до начала работ, материалы и комплектация в ходе строительства."]);
			return obj;
		}
		Prep_titles(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Prep_title()), (this.Prep_text())]);
			return obj;
		}
		Prep_head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Prep_num()), (this.Prep_titles())]);
			return obj;
		}
		Card_demo_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/demolition-preparation.webp");
			(obj.title) = () => ("Здание в подготовке к демонтажу");
			return obj;
		}
		Card_demo_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Демонтаж и подготовка площадки"]);
			return obj;
		}
		Card_demo_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Оценка объекта, организация работ и освобождение участка."]);
			return obj;
		}
		Card_demo_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_demo_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_demo_title()), 
				(this.Card_demo_text()), 
				(this.Card_demo_more())
			]);
			return obj;
		}
		Card_demo(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "demolition"});
			(obj.sub) = () => ([(this.Card_demo_img()), (this.Card_demo_body())]);
			return obj;
		}
		Card_concrete_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/concrete-batching-plant.webp");
			(obj.title) = () => ("Производство и поставка бетона");
			return obj;
		}
		Card_concrete_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Бетон и бетонные изделия"]);
			return obj;
		}
		Card_concrete_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Изготовление, поставка и обсуждение комплектации объекта."]);
			return obj;
		}
		Card_concrete_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_concrete_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_concrete_title()), 
				(this.Card_concrete_text()), 
				(this.Card_concrete_more())
			]);
			return obj;
		}
		Card_concrete(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "concrete"});
			(obj.sub) = () => ([(this.Card_concrete_img()), (this.Card_concrete_body())]);
			return obj;
		}
		Card_supply_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/supply-electrical-equipment.webp");
			(obj.title) = () => ("Промышленное оборудование для строительных объектов");
			return obj;
		}
		Card_supply_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Поставки и комплектация"]);
			return obj;
		}
		Card_supply_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Материалы, оборудование и взаимодействие с заводами-партнёрами."]);
			return obj;
		}
		Card_supply_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_supply_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_supply_title()), 
				(this.Card_supply_text()), 
				(this.Card_supply_more())
			]);
			return obj;
		}
		Card_supply(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "supply"});
			(obj.sub) = () => ([(this.Card_supply_img()), (this.Card_supply_body())]);
			return obj;
		}
		Prep_cards(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_demo()), 
				(this.Card_concrete()), 
				(this.Card_supply())
			]);
			return obj;
		}
		Prep_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Prep_head()), (this.Prep_cards())]);
			return obj;
		}
		Prep(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({...(this.$.$mol_view.prototype.attr.call(obj)), "id": "preparation"});
			(obj.sub) = () => ([(this.Prep_box())]);
			return obj;
		}
		Eng_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["03"]);
			return obj;
		}
		Eng_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Проектирование, измерения и визуализация"]);
			return obj;
		}
		Eng_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Точные исходные данные, инженерные решения и представление будущего проекта."]);
			return obj;
		}
		Eng_titles(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Eng_title()), (this.Eng_text())]);
			return obj;
		}
		Eng_head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Eng_num()), (this.Eng_titles())]);
			return obj;
		}
		Card_scan_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/scanning-point-cloud.webp");
			(obj.title) = () => ("Цифровое облако точек здания");
			return obj;
		}
		Card_scan_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["3D-сканирование и геодезическая съёмка"]);
			return obj;
		}
		Card_scan_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Обмеры зданий, топосъёмка территорий, облака точек и ЦМР."]);
			return obj;
		}
		Card_scan_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_scan_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_scan_title()), 
				(this.Card_scan_text()), 
				(this.Card_scan_more())
			]);
			return obj;
		}
		Card_scan(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "scanning"});
			(obj.sub) = () => ([(this.Card_scan_img()), (this.Card_scan_body())]);
			return obj;
		}
		Card_eng_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/engineering-bim-coordination.webp");
			(obj.title) = () => ("Инженерное проектирование и BIM-координация");
			return obj;
		}
		Card_eng_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Инженерные работы и инжиниринговые решения"]);
			return obj;
		}
		Card_eng_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Обследования, технические решения, проектная координация и подготовка комплексных задач."]);
			return obj;
		}
		Card_eng_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_eng_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_eng_title()), 
				(this.Card_eng_text()), 
				(this.Card_eng_more())
			]);
			return obj;
		}
		Card_eng(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "engineering"});
			(obj.sub) = () => ([(this.Card_eng_img()), (this.Card_eng_body())]);
			return obj;
		}
		Card_models_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/model-stadium-final.webp");
			(obj.title) = () => ("Архитектурный макет спортивного комплекса");
			return obj;
		}
		Card_models_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Архитектурные макеты и 3D-модели"]);
			return obj;
		}
		Card_models_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Физические макеты, цифровые модели и выставочные презентации."]);
			return obj;
		}
		Card_models_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_models_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_models_title()), 
				(this.Card_models_text()), 
				(this.Card_models_more())
			]);
			return obj;
		}
		Card_models(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "models"});
			(obj.sub) = () => ([(this.Card_models_img()), (this.Card_models_body())]);
			return obj;
		}
		Eng_cards(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_scan()), 
				(this.Card_eng()), 
				(this.Card_models())
			]);
			return obj;
		}
		Eng_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Eng_head()), (this.Eng_cards())]);
			return obj;
		}
		Eng(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({...(this.$.$mol_view.prototype.attr.call(obj)), "id": "design-engineering"});
			(obj.sub) = () => ([(this.Eng_box())]);
			return obj;
		}
		Int_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["04"]);
			return obj;
		}
		Int_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Дизайн помещений"]);
			return obj;
		}
		Int_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Частные и коммерческие интерьеры — от концепции до подготовки решений для реализации."]);
			return obj;
		}
		Int_titles(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Int_title()), (this.Int_text())]);
			return obj;
		}
		Int_head(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Int_num()), (this.Int_titles())]);
			return obj;
		}
		Card_int_img(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/interior-panoramic-living-41.webp");
			(obj.title) = () => ("Концепт интерьера с панорамным остеклением");
			return obj;
		}
		Card_int_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Дизайн частных и общественных пространств"]);
			return obj;
		}
		Card_int_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Дома, квартиры, офисы, гостиницы, кафе и рестораны."]);
			return obj;
		}
		Card_int_more(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Подробнее →"]);
			return obj;
		}
		Card_int_body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card_int_title()), 
				(this.Card_int_text()), 
				(this.Card_int_more())
			]);
			return obj;
		}
		Card_int(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "interior-design"});
			(obj.sub) = () => ([(this.Card_int_img()), (this.Card_int_body())]);
			return obj;
		}
		Int_cards(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Card_int())]);
			return obj;
		}
		Int_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Int_head()), (this.Int_cards())]);
			return obj;
		}
		Int(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({...(this.$.$mol_view.prototype.attr.call(obj)), "id": "interiors"});
			(obj.sub) = () => ([(this.Int_box())]);
			return obj;
		}
		Bridge_eyebrow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["КАК ЭТО РАБОТАЕТ"]);
			return obj;
		}
		Bridge_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Один проект. Несколько компетенций. Единая координация."]);
			return obj;
		}
		Bridge_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Для сложного объекта могут понадобиться проектировщики, производители, проектные, инженерные, инжиниринговые и строительные компании. МОСПРОМСТРОЙ формирует состав участников под задачу и организует взаимодействие по согласованному плану."]);
			return obj;
		}
		Bridge_discuss(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "contact"});
			(obj.title) = () => ("Обсудить строительную задачу");
			return obj;
		}
		Bridge_cons(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "consortium"});
			(obj.title) = () => ("Как устроен консорциум");
			return obj;
		}
		Bridge_actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Bridge_discuss()), (this.Bridge_cons())]);
			return obj;
		}
		Bridge_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Bridge_eyebrow()), 
				(this.Bridge_title()), 
				(this.Bridge_text()), 
				(this.Bridge_actions())
			]);
			return obj;
		}
		Bridge(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Bridge_box())]);
			return obj;
		}
		sub(){
			return [
				(this.Head()), 
				(this.Jump()), 
				(this.Build()), 
				(this.Prep()), 
				(this.Eng()), 
				(this.Int()), 
				(this.Bridge())
			];
		}
	};
	($mol_mem(($.$app_mps_directions.prototype), "Eyebrow"));
	($mol_mem(($.$app_mps_directions.prototype), "Title"));
	($mol_mem(($.$app_mps_directions.prototype), "Lead"));
	($mol_mem(($.$app_mps_directions.prototype), "Discuss"));
	($mol_mem(($.$app_mps_directions.prototype), "Telegram"));
	($mol_mem(($.$app_mps_directions.prototype), "Actions"));
	($mol_mem(($.$app_mps_directions.prototype), "Head_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Head"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump_intro"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump_build"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump_prep"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump_eng"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump_int"));
	($mol_mem(($.$app_mps_directions.prototype), "Jumps"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Jump"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_num"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_titles"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_head"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_fast_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_fast_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_fast_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_fast_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_fast_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_fast"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_home_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_home_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_home_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_home_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_home_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_home"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_ind_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_ind_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_ind_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_ind_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_ind_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_ind"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_com_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_com_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_com_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_com_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_com_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_com"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_cards"));
	($mol_mem(($.$app_mps_directions.prototype), "Build_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Build"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_num"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_titles"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_head"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_demo_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_demo_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_demo_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_demo_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_demo_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_demo"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_concrete_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_concrete_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_concrete_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_concrete_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_concrete_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_concrete"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_supply_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_supply_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_supply_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_supply_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_supply_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_supply"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_cards"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Prep"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_num"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_titles"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_head"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_scan_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_scan_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_scan_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_scan_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_scan_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_scan"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_eng_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_eng_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_eng_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_eng_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_eng_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_eng"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_models_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_models_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_models_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_models_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_models_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_models"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_cards"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Eng"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_num"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_titles"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_head"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_int_img"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_int_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_int_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_int_more"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_int_body"));
	($mol_mem(($.$app_mps_directions.prototype), "Card_int"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_cards"));
	($mol_mem(($.$app_mps_directions.prototype), "Int_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Int"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_eyebrow"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_title"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_text"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_discuss"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_cons"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_actions"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge_box"));
	($mol_mem(($.$app_mps_directions.prototype), "Bridge"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/directions/directions.view.css", "[app_mps_directions] {\n\tflex-direction: column;\n\twidth: 100%;\n}\n\n[app_mps_directions_head] {\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tpadding: 72px 0 56px;\n}\n\n[app_mps_directions_head_box],\n[app_mps_directions_jump_box],\n[app_mps_directions_build_box],\n[app_mps_directions_prep_box],\n[app_mps_directions_eng_box],\n[app_mps_directions_int_box],\n[app_mps_directions_bridge_box] {\n\twidth: min(1320px, calc(100% - 64px));\n\tmargin: 0 auto;\n\tflex-direction: column;\n}\n\n[app_mps_directions_eyebrow],\n[app_mps_directions_bridge_eyebrow] {\n\tfont-size: 17px;\n\tletter-spacing: 0.1em;\n\tfont-weight: 800;\n\tline-height: 1.4;\n\tcolor: #ffd67a;\n\tmargin: 0 0 18px;\n}\n\n[app_mps_directions_title] {\n\tmargin: 0 0 18px;\n\tfont-size: clamp(36px, 4.4vw, 56px);\n\tletter-spacing: -0.03em;\n\tline-height: 1.2;\n\tfont-weight: 750;\n\tmax-width: 18em;\n}\n\n[app_mps_directions_lead] {\n\tmax-width: 46rem;\n\tcolor: #d5e2e8;\n\tfont-size: 20px;\n\tline-height: 1.65;\n\tmargin: 0 0 28px;\n}\n\n[app_mps_directions_actions],\n[app_mps_directions_bridge_actions] {\n\tgap: 12px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_directions_discuss],\n[app_mps_directions_bridge_discuss] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tpadding: 14px 20px;\n\tbackground: #f6c858;\n\tcolor: #142630;\n\tfont-weight: 800;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n}\n\n[app_mps_directions_telegram],\n[app_mps_directions_bridge_cons] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tpadding: 14px 20px;\n\tborder: 1px solid #ffffff8c;\n\tcolor: #fff;\n\tfont-weight: 700;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n}\n\n[app_mps_directions_bridge_cons] {\n\tborder-color: #10263555;\n\tcolor: #102635;\n\tbackground: #fff;\n}\n\n[app_mps_directions_jump] {\n\tpadding: 28px 0;\n\tbackground: #fff;\n}\n\n[app_mps_directions_jump_intro] {\n\tcolor: #65757a;\n\tmargin: 0 0 14px;\n}\n\n[app_mps_directions_jumps] {\n\tgap: 10px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_directions_jump_build],\n[app_mps_directions_jump_prep],\n[app_mps_directions_jump_eng],\n[app_mps_directions_jump_int] {\n\tpadding: 10px 14px;\n\tbackground: #f3f4f1;\n\tcolor: #102635;\n\ttext-decoration: none;\n\tfont-weight: 700;\n\tfont-size: 14px;\n\tborder-radius: 4px;\n}\n\n[app_mps_directions_build],\n[app_mps_directions_eng] {\n\tpadding: 56px 0;\n\tbackground: #fff;\n}\n\n[app_mps_directions_prep],\n[app_mps_directions_int] {\n\tpadding: 56px 0;\n\tbackground: #f3f4f1;\n}\n\n[app_mps_directions_build_head],\n[app_mps_directions_prep_head],\n[app_mps_directions_eng_head],\n[app_mps_directions_int_head] {\n\tgap: 18px;\n\talign-items: flex-start;\n\tmargin: 0 0 28px;\n}\n\n[app_mps_directions_build_num],\n[app_mps_directions_prep_num],\n[app_mps_directions_eng_num],\n[app_mps_directions_int_num] {\n\tfont-size: 28px;\n\tfont-weight: 800;\n\tcolor: #ae842a;\n\tflex: none;\n\tmin-width: 2.2em;\n}\n\n[app_mps_directions_build_titles],\n[app_mps_directions_prep_titles],\n[app_mps_directions_eng_titles],\n[app_mps_directions_int_titles] {\n\tflex-direction: column;\n\tgap: 10px;\n}\n\n[app_mps_directions_build_title],\n[app_mps_directions_prep_title],\n[app_mps_directions_eng_title],\n[app_mps_directions_int_title],\n[app_mps_directions_bridge_title] {\n\tmargin: 0;\n\tfont-size: clamp(28px, 3vw, 40px);\n\tletter-spacing: -0.02em;\n\tline-height: 1.25;\n\tfont-weight: 750;\n\tcolor: #102635;\n}\n\n[app_mps_directions_build_text],\n[app_mps_directions_prep_text],\n[app_mps_directions_eng_text],\n[app_mps_directions_int_text],\n[app_mps_directions_bridge_text] {\n\tcolor: #54656a;\n\tfont-size: 17px;\n\tline-height: 1.65;\n\tmax-width: 48rem;\n}\n\n[app_mps_directions_build_cards],\n[app_mps_directions_prep_cards],\n[app_mps_directions_eng_cards],\n[app_mps_directions_int_cards] {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(2, minmax(0, 1fr));\n\tgap: 16px;\n}\n\n[app_mps_directions_prep_cards],\n[app_mps_directions_eng_cards] {\n\tgrid-template-columns: repeat(3, minmax(0, 1fr));\n}\n\n[app_mps_directions_int_cards] {\n\tgrid-template-columns: minmax(0, 1fr);\n\tmax-width: 640px;\n}\n\n[app_mps_directions_card_fast],\n[app_mps_directions_card_home],\n[app_mps_directions_card_ind],\n[app_mps_directions_card_com],\n[app_mps_directions_card_demo],\n[app_mps_directions_card_concrete],\n[app_mps_directions_card_supply],\n[app_mps_directions_card_scan],\n[app_mps_directions_card_eng],\n[app_mps_directions_card_models],\n[app_mps_directions_card_int] {\n\tflex-direction: column;\n\tbackground: #fff;\n\tborder-radius: 8px;\n\toverflow: hidden;\n\ttext-decoration: none;\n\tcolor: #102635;\n\tbox-shadow: 0 1px 0 #10263512;\n}\n\n[app_mps_directions_card_fast_img],\n[app_mps_directions_card_home_img],\n[app_mps_directions_card_ind_img],\n[app_mps_directions_card_com_img],\n[app_mps_directions_card_demo_img],\n[app_mps_directions_card_concrete_img],\n[app_mps_directions_card_supply_img],\n[app_mps_directions_card_scan_img],\n[app_mps_directions_card_eng_img],\n[app_mps_directions_card_models_img],\n[app_mps_directions_card_int_img] {\n\twidth: 100%;\n\theight: 180px;\n\tobject-fit: cover;\n}\n\n[app_mps_directions_card_fast_body],\n[app_mps_directions_card_home_body],\n[app_mps_directions_card_ind_body],\n[app_mps_directions_card_com_body],\n[app_mps_directions_card_demo_body],\n[app_mps_directions_card_concrete_body],\n[app_mps_directions_card_supply_body],\n[app_mps_directions_card_scan_body],\n[app_mps_directions_card_eng_body],\n[app_mps_directions_card_models_body],\n[app_mps_directions_card_int_body] {\n\tflex-direction: column;\n\tpadding: 18px 18px 20px;\n\tgap: 8px;\n}\n\n[app_mps_directions_card_fast_title],\n[app_mps_directions_card_home_title],\n[app_mps_directions_card_ind_title],\n[app_mps_directions_card_com_title],\n[app_mps_directions_card_demo_title],\n[app_mps_directions_card_concrete_title],\n[app_mps_directions_card_supply_title],\n[app_mps_directions_card_scan_title],\n[app_mps_directions_card_eng_title],\n[app_mps_directions_card_models_title],\n[app_mps_directions_card_int_title] {\n\tmargin: 0;\n\tfont-size: 18px;\n\tletter-spacing: -0.02em;\n}\n\n[app_mps_directions_card_fast_text],\n[app_mps_directions_card_home_text],\n[app_mps_directions_card_ind_text],\n[app_mps_directions_card_com_text],\n[app_mps_directions_card_demo_text],\n[app_mps_directions_card_concrete_text],\n[app_mps_directions_card_supply_text],\n[app_mps_directions_card_scan_text],\n[app_mps_directions_card_eng_text],\n[app_mps_directions_card_models_text],\n[app_mps_directions_card_int_text] {\n\tcolor: #65757a;\n\tfont-size: 14px;\n\tline-height: 1.5;\n}\n\n[app_mps_directions_card_fast_more],\n[app_mps_directions_card_home_more],\n[app_mps_directions_card_ind_more],\n[app_mps_directions_card_com_more],\n[app_mps_directions_card_demo_more],\n[app_mps_directions_card_concrete_more],\n[app_mps_directions_card_supply_more],\n[app_mps_directions_card_scan_more],\n[app_mps_directions_card_eng_more],\n[app_mps_directions_card_models_more],\n[app_mps_directions_card_int_more] {\n\tcolor: #ae842a;\n\tfont-weight: 800;\n\tfont-size: 13px;\n\tmargin-top: 6px;\n}\n\n[app_mps_directions_bridge] {\n\tpadding: 72px 0;\n\tbackground: #0d2735;\n\tcolor: #fff;\n}\n\n[app_mps_directions_bridge_title] {\n\tcolor: #fff;\n\tmax-width: 16em;\n\tmargin: 0 0 18px;\n}\n\n[app_mps_directions_bridge_text] {\n\tcolor: #c9d7dd;\n\tmargin: 0 0 28px;\n}\n\n@media (max-width: 950px) {\n\t[app_mps_directions_build_cards],\n\t[app_mps_directions_prep_cards],\n\t[app_mps_directions_eng_cards] {\n\t\tgrid-template-columns: 1fr;\n\t}\n}\n\n@media (max-width: 650px) {\n\t[app_mps_directions_head_box],\n\t[app_mps_directions_jump_box],\n\t[app_mps_directions_build_box],\n\t[app_mps_directions_prep_box],\n\t[app_mps_directions_eng_box],\n\t[app_mps_directions_int_box],\n\t[app_mps_directions_bridge_box] {\n\t\twidth: calc(100% - 36px);\n\t}\n\t[app_mps_directions_actions],\n\t[app_mps_directions_bridge_actions] {\n\t\tflex-direction: column;\n\t}\n\t[app_mps_directions_discuss],\n\t[app_mps_directions_telegram],\n\t[app_mps_directions_bridge_discuss],\n\t[app_mps_directions_bridge_cons] {\n\t\twidth: 100%;\n\t\tjustify-content: center;\n\t}\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_list) = class $mol_list extends ($.$mol_view) {
		gap_before(){
			return 0;
		}
		Gap_before(){
			const obj = new this.$.$mol_view();
			(obj.style) = () => ({"paddingTop": (this.gap_before())});
			return obj;
		}
		Empty(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		gap_after(){
			return 0;
		}
		Gap_after(){
			const obj = new this.$.$mol_view();
			(obj.style) = () => ({"paddingTop": (this.gap_after())});
			return obj;
		}
		rows(){
			return [
				(this.Gap_before()), 
				(this.Empty()), 
				(this.Gap_after())
			];
		}
		render_visible_only(){
			return true;
		}
		render_over(){
			return 0.1;
		}
		sub(){
			return (this.rows());
		}
		item_height_min(id){
			return 1;
		}
		item_width_min(id){
			return 1;
		}
		view_window_shift(next){
			if(next !== undefined) return next;
			return 0;
		}
		view_window(){
			return [0, 0];
		}
	};
	($mol_mem(($.$mol_list.prototype), "Gap_before"));
	($mol_mem(($.$mol_list.prototype), "Empty"));
	($mol_mem(($.$mol_list.prototype), "Gap_after"));
	($mol_mem(($.$mol_list.prototype), "view_window_shift"));


;
"use strict";
var $;
(function ($) {
    let cache = null;
    function $mol_support_css_overflow_anchor() {
        return cache ?? (cache = this.$mol_dom_context.CSS?.supports('overflow-anchor:auto') ?? false);
    }
    $.$mol_support_css_overflow_anchor = $mol_support_css_overflow_anchor;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_dom_listener extends $mol_object {
        _node;
        _event;
        _handler;
        _config;
        constructor(_node, _event, _handler, _config = { passive: true }) {
            super();
            this._node = _node;
            this._event = _event;
            this._handler = _handler;
            this._config = _config;
            this._node.addEventListener(this._event, this._handler, this._config);
        }
        destructor() {
            this._node.removeEventListener(this._event, this._handler, this._config);
            super.destructor();
        }
    }
    $.$mol_dom_listener = $mol_dom_listener;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_print extends $mol_object {
        static before() {
            return new $mol_dom_listener(this.$.$mol_dom_context, 'beforeprint', () => {
                this.active(true);
            });
        }
        static after() {
            return new $mol_dom_listener(this.$.$mol_dom_context, 'afterprint', () => {
                this.active(false);
            });
        }
        static active(next) {
            this.before();
            this.after();
            return next || false;
        }
    }
    __decorate([
        $mol_mem
    ], $mol_print, "before", null);
    __decorate([
        $mol_mem
    ], $mol_print, "after", null);
    __decorate([
        $mol_mem
    ], $mol_print, "active", null);
    $.$mol_print = $mol_print;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * The list of rows with lazy/virtual rendering support based on `minimal_height` of rows.
         * `mol_list` should contain only components that inherits `mol_view`. You should not place raw strings or numbers in list.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_list_demo
         */
        class $mol_list extends $.$mol_list {
            sub() {
                const rows = this.rows();
                const next = (rows.length === 0) ? [this.Empty()] : rows;
                const prev = $mol_mem_cached(() => this.sub());
                const [start, end] = $mol_mem_cached(() => this.view_window()) ?? [0, 0];
                if (prev && $mol_mem_cached(() => prev[start] !== next[start])) {
                    const index = $mol_mem_cached(() => next.indexOf(prev[start])) ?? -1;
                    if (index >= 0)
                        this.view_window_shift(index - start);
                }
                return next;
            }
            render_visible_only() {
                return this.$.$mol_support_css_overflow_anchor();
            }
            _view_window_last = [0, 0];
            view_window(next) {
                const kids = this.sub();
                if (kids.length < 3)
                    return [0, kids.length];
                if (this.$.$mol_print.active())
                    return [0, kids.length];
                const rect = this.view_rect();
                if (next)
                    return next;
                let [min, max] = $mol_mem_cached(() => this.view_window()) ?? this._view_window_last;
                const shift = this.view_window_shift();
                this.view_window_shift(0);
                min += shift;
                max += shift;
                let max2 = max = Math.min(max, kids.length);
                let min2 = min = Math.max(0, Math.min(min, max - 1));
                const anchoring = this.render_visible_only();
                const window_height = this.$.$mol_window.size().height + 40;
                const over = Math.ceil(window_height * this.render_over());
                const limit_top = -over;
                const limit_bottom = window_height + over;
                const gap_before = $mol_mem_cached(() => this.gap_before()) ?? 0;
                const gap_after = $mol_mem_cached(() => this.gap_after()) ?? 0;
                let top = Math.ceil(rect?.top ?? 0) + gap_before;
                let bottom = Math.ceil(rect?.bottom ?? 0) - gap_after;
                // change nothing when already covers all limits
                if (top <= limit_top && bottom >= limit_bottom) {
                    return [min2, max2];
                }
                // jumps when fully over limits
                if (anchoring && ((bottom < limit_top) || (top > limit_bottom))) {
                    min = 0;
                    top = Math.ceil(rect?.top ?? 0);
                    while (min < (kids.length - 1)) {
                        const height = this.item_height_min(min);
                        if (top + height >= limit_top)
                            break;
                        top += height;
                        ++min;
                    }
                    min2 = min;
                    max2 = max = min;
                    bottom = top;
                }
                let top2 = top;
                let bottom2 = bottom;
                // force recalc min when overlapse top limit
                if (anchoring && (top < limit_top) && (bottom < limit_bottom) && (max < kids.length)) {
                    min2 = max;
                    top2 = bottom;
                }
                // force recalc max when overlapse bottom limit
                if ((bottom > limit_bottom) && (top > limit_top) && (min > 0)) {
                    max2 = min;
                    bottom2 = top;
                }
                // extend min to cover top limit
                while (anchoring && ((top2 > limit_top) && (min2 > 0))) {
                    --min2;
                    top2 -= this.item_height_min(min2);
                }
                // extend max to cover bottom limit
                while (bottom2 < limit_bottom && max2 < kids.length) {
                    bottom2 += this.item_height_min(max2);
                    ++max2;
                }
                return [min2, max2];
            }
            item_height_min(index) {
                try {
                    return this.sub()[index]?.minimal_height() ?? 0;
                }
                catch (error) {
                    $mol_fail_log(error);
                    return 0;
                }
            }
            row_width_min(index) {
                try {
                    return this.sub()[index]?.minimal_width() ?? 0;
                }
                catch (error) {
                    $mol_fail_log(error);
                    return 0;
                }
            }
            gap_before() {
                let gap = 0;
                const skipped = this.view_window()[0];
                for (let i = 0; i < skipped; ++i)
                    gap += this.item_height_min(i);
                return gap;
            }
            gap_after() {
                let gap = 0;
                const from = this.view_window()[1];
                const to = this.sub().length;
                for (let i = from; i < to; ++i)
                    gap += this.item_height_min(i);
                return gap;
            }
            sub_visible() {
                return [
                    ...this.gap_before() ? [this.Gap_before()] : [],
                    ...this.sub().slice(...this._view_window_last = this.view_window()),
                    ...this.gap_after() ? [this.Gap_after()] : [],
                ];
            }
            minimal_height() {
                let height = 0;
                const len = this.sub().length;
                for (let i = 0; i < len; ++i)
                    height += this.item_height_min(i);
                return height;
            }
            minimal_width() {
                let width = 0;
                const len = this.sub().length;
                for (let i = 0; i < len; ++i)
                    width = Math.max(width, this.item_width_min(i));
                return width;
            }
            force_render(path) {
                const kids = this.rows();
                const index = kids.findIndex(item => path.has(item));
                if (index >= 0) {
                    const win = this.view_window();
                    if (index < win[0] || index >= win[1]) {
                        this.view_window([this.render_visible_only() ? index : 0, index + 1]);
                    }
                    kids[index].force_render(path);
                }
            }
        }
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "sub", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "view_window", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "gap_before", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "gap_after", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "sub_visible", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "minimal_height", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "minimal_width", null);
        $$.$mol_list = $mol_list;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/list/list.view.css", "[mol_list] {\n\twill-change: contents;\n\tdisplay: flex;\n\tflex-direction: column;\n\tflex-shrink: 0;\n\tmax-width: 100%;\n\t/* display: flex;\n\talign-items: stretch;\n\talign-content: stretch; */\n\ttransition: none;\n\t/* will-change: contents; */\n}\n\n[mol_list]:where([mol_view_error]) {\n\tmin-height: 1.5rem;\n}\n\n[mol_list_gap_before] ,\n[mol_list_gap_after] {\n\tdisplay: block !important;\n\tflex: none;\n\ttransition: none;\n\toverflow-anchor: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_speck) = class $mol_speck extends ($.$mol_view) {
		value(){
			return null;
		}
		theme(){
			return "$mol_theme_accent";
		}
		sub(){
			return [(this.value())];
		}
	};


;
"use strict";
var $;
(function ($) {
    /**
     * Z-index values for layers
     * https://page.hyoo.ru/#!=xthcpx_wqmiba
     */
    $.$mol_layer = $mol_style_prop('mol_layer', [
        'hover',
        'focus',
        'speck',
        'float',
        'popup',
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/layer/layer.css", ":root {\n\t--mol_layer_hover: 1;\n\t--mol_layer_focus: 2;\n\t--mol_layer_speck: 3;\n\t--mol_layer_float: 4;\n\t--mol_layer_popup: 5;\n}\n");
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/speck/speck.view.css", "[mol_speck] {\n\tfont-size: .75rem;\n\tborder-radius: 1rem;\n\tmargin: -0.5rem -0.2rem;\n\talign-self: flex-start;\n\tmin-height: 1em;\n\tmin-width: .75rem;\n\tvertical-align: sub;\n\tpadding: 0 .2rem;\n\tposition: absolute;\n\tz-index: var(--mol_layer_speck);\n\ttext-align: center;\n\tline-height: .9;\n\tdisplay: inline-block;\n\twhite-space: nowrap;\n\ttext-overflow: ellipsis;\n\tuser-select: none;\n\tbox-shadow: 0 0 3px rgba(0,0,0,.5);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_button) = class $mol_button extends ($.$mol_view) {
		event_activate(next){
			if(next !== undefined) return next;
			return null;
		}
		activate(next){
			return (this.event_activate(next));
		}
		clicks(next){
			if(next !== undefined) return next;
			return null;
		}
		event_key_press(next){
			if(next !== undefined) return next;
			return null;
		}
		key_press(next){
			return (this.event_key_press(next));
		}
		disabled(){
			return false;
		}
		tab_index(){
			return 0;
		}
		hint(){
			return "";
		}
		hint_safe(){
			return (this.hint());
		}
		error(){
			return "";
		}
		enabled(){
			return true;
		}
		click(next){
			if(next !== undefined) return next;
			return null;
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		status(next){
			if(next !== undefined) return next;
			return [];
		}
		event(){
			return {
				...(super.event()), 
				"click": (next) => (this.activate(next)), 
				"dblclick": (next) => (this.clicks(next)), 
				"keydown": (next) => (this.key_press(next))
			};
		}
		attr(){
			return {
				...(super.attr()), 
				"disabled": (this.disabled()), 
				"role": "button", 
				"tabindex": (this.tab_index()), 
				"title": (this.hint_safe())
			};
		}
		sub(){
			return [(this.title())];
		}
		Speck(){
			const obj = new this.$.$mol_speck();
			(obj.value) = () => ((this.error()));
			return obj;
		}
	};
	($mol_mem(($.$mol_button.prototype), "event_activate"));
	($mol_mem(($.$mol_button.prototype), "clicks"));
	($mol_mem(($.$mol_button.prototype), "event_key_press"));
	($mol_mem(($.$mol_button.prototype), "click"));
	($mol_mem(($.$mol_button.prototype), "event_click"));
	($mol_mem(($.$mol_button.prototype), "status"));
	($mol_mem(($.$mol_button.prototype), "Speck"));


;
"use strict";
var $;
(function ($) {
    /**
    * Key names code for hotkey
    * @see [mol_hotkey](../../hotkey/hotkey.view.ts)
    */
    let $mol_keyboard_code;
    (function ($mol_keyboard_code) {
        $mol_keyboard_code[$mol_keyboard_code["backspace"] = 8] = "backspace";
        $mol_keyboard_code[$mol_keyboard_code["tab"] = 9] = "tab";
        $mol_keyboard_code[$mol_keyboard_code["enter"] = 13] = "enter";
        $mol_keyboard_code[$mol_keyboard_code["shift"] = 16] = "shift";
        $mol_keyboard_code[$mol_keyboard_code["ctrl"] = 17] = "ctrl";
        $mol_keyboard_code[$mol_keyboard_code["alt"] = 18] = "alt";
        $mol_keyboard_code[$mol_keyboard_code["pause"] = 19] = "pause";
        $mol_keyboard_code[$mol_keyboard_code["capsLock"] = 20] = "capsLock";
        $mol_keyboard_code[$mol_keyboard_code["escape"] = 27] = "escape";
        $mol_keyboard_code[$mol_keyboard_code["space"] = 32] = "space";
        $mol_keyboard_code[$mol_keyboard_code["pageUp"] = 33] = "pageUp";
        $mol_keyboard_code[$mol_keyboard_code["pageDown"] = 34] = "pageDown";
        $mol_keyboard_code[$mol_keyboard_code["end"] = 35] = "end";
        $mol_keyboard_code[$mol_keyboard_code["home"] = 36] = "home";
        $mol_keyboard_code[$mol_keyboard_code["left"] = 37] = "left";
        $mol_keyboard_code[$mol_keyboard_code["up"] = 38] = "up";
        $mol_keyboard_code[$mol_keyboard_code["right"] = 39] = "right";
        $mol_keyboard_code[$mol_keyboard_code["down"] = 40] = "down";
        $mol_keyboard_code[$mol_keyboard_code["insert"] = 45] = "insert";
        $mol_keyboard_code[$mol_keyboard_code["delete"] = 46] = "delete";
        $mol_keyboard_code[$mol_keyboard_code["key0"] = 48] = "key0";
        $mol_keyboard_code[$mol_keyboard_code["key1"] = 49] = "key1";
        $mol_keyboard_code[$mol_keyboard_code["key2"] = 50] = "key2";
        $mol_keyboard_code[$mol_keyboard_code["key3"] = 51] = "key3";
        $mol_keyboard_code[$mol_keyboard_code["key4"] = 52] = "key4";
        $mol_keyboard_code[$mol_keyboard_code["key5"] = 53] = "key5";
        $mol_keyboard_code[$mol_keyboard_code["key6"] = 54] = "key6";
        $mol_keyboard_code[$mol_keyboard_code["key7"] = 55] = "key7";
        $mol_keyboard_code[$mol_keyboard_code["key8"] = 56] = "key8";
        $mol_keyboard_code[$mol_keyboard_code["key9"] = 57] = "key9";
        $mol_keyboard_code[$mol_keyboard_code["A"] = 65] = "A";
        $mol_keyboard_code[$mol_keyboard_code["B"] = 66] = "B";
        $mol_keyboard_code[$mol_keyboard_code["C"] = 67] = "C";
        $mol_keyboard_code[$mol_keyboard_code["D"] = 68] = "D";
        $mol_keyboard_code[$mol_keyboard_code["E"] = 69] = "E";
        $mol_keyboard_code[$mol_keyboard_code["F"] = 70] = "F";
        $mol_keyboard_code[$mol_keyboard_code["G"] = 71] = "G";
        $mol_keyboard_code[$mol_keyboard_code["H"] = 72] = "H";
        $mol_keyboard_code[$mol_keyboard_code["I"] = 73] = "I";
        $mol_keyboard_code[$mol_keyboard_code["J"] = 74] = "J";
        $mol_keyboard_code[$mol_keyboard_code["K"] = 75] = "K";
        $mol_keyboard_code[$mol_keyboard_code["L"] = 76] = "L";
        $mol_keyboard_code[$mol_keyboard_code["M"] = 77] = "M";
        $mol_keyboard_code[$mol_keyboard_code["N"] = 78] = "N";
        $mol_keyboard_code[$mol_keyboard_code["O"] = 79] = "O";
        $mol_keyboard_code[$mol_keyboard_code["P"] = 80] = "P";
        $mol_keyboard_code[$mol_keyboard_code["Q"] = 81] = "Q";
        $mol_keyboard_code[$mol_keyboard_code["R"] = 82] = "R";
        $mol_keyboard_code[$mol_keyboard_code["S"] = 83] = "S";
        $mol_keyboard_code[$mol_keyboard_code["T"] = 84] = "T";
        $mol_keyboard_code[$mol_keyboard_code["U"] = 85] = "U";
        $mol_keyboard_code[$mol_keyboard_code["V"] = 86] = "V";
        $mol_keyboard_code[$mol_keyboard_code["W"] = 87] = "W";
        $mol_keyboard_code[$mol_keyboard_code["X"] = 88] = "X";
        $mol_keyboard_code[$mol_keyboard_code["Y"] = 89] = "Y";
        $mol_keyboard_code[$mol_keyboard_code["Z"] = 90] = "Z";
        $mol_keyboard_code[$mol_keyboard_code["metaLeft"] = 91] = "metaLeft";
        $mol_keyboard_code[$mol_keyboard_code["metaRight"] = 92] = "metaRight";
        $mol_keyboard_code[$mol_keyboard_code["select"] = 93] = "select";
        $mol_keyboard_code[$mol_keyboard_code["numpad0"] = 96] = "numpad0";
        $mol_keyboard_code[$mol_keyboard_code["numpad1"] = 97] = "numpad1";
        $mol_keyboard_code[$mol_keyboard_code["numpad2"] = 98] = "numpad2";
        $mol_keyboard_code[$mol_keyboard_code["numpad3"] = 99] = "numpad3";
        $mol_keyboard_code[$mol_keyboard_code["numpad4"] = 100] = "numpad4";
        $mol_keyboard_code[$mol_keyboard_code["numpad5"] = 101] = "numpad5";
        $mol_keyboard_code[$mol_keyboard_code["numpad6"] = 102] = "numpad6";
        $mol_keyboard_code[$mol_keyboard_code["numpad7"] = 103] = "numpad7";
        $mol_keyboard_code[$mol_keyboard_code["numpad8"] = 104] = "numpad8";
        $mol_keyboard_code[$mol_keyboard_code["numpad9"] = 105] = "numpad9";
        $mol_keyboard_code[$mol_keyboard_code["multiply"] = 106] = "multiply";
        $mol_keyboard_code[$mol_keyboard_code["add"] = 107] = "add";
        $mol_keyboard_code[$mol_keyboard_code["subtract"] = 109] = "subtract";
        $mol_keyboard_code[$mol_keyboard_code["decimal"] = 110] = "decimal";
        $mol_keyboard_code[$mol_keyboard_code["divide"] = 111] = "divide";
        $mol_keyboard_code[$mol_keyboard_code["F1"] = 112] = "F1";
        $mol_keyboard_code[$mol_keyboard_code["F2"] = 113] = "F2";
        $mol_keyboard_code[$mol_keyboard_code["F3"] = 114] = "F3";
        $mol_keyboard_code[$mol_keyboard_code["F4"] = 115] = "F4";
        $mol_keyboard_code[$mol_keyboard_code["F5"] = 116] = "F5";
        $mol_keyboard_code[$mol_keyboard_code["F6"] = 117] = "F6";
        $mol_keyboard_code[$mol_keyboard_code["F7"] = 118] = "F7";
        $mol_keyboard_code[$mol_keyboard_code["F8"] = 119] = "F8";
        $mol_keyboard_code[$mol_keyboard_code["F9"] = 120] = "F9";
        $mol_keyboard_code[$mol_keyboard_code["F10"] = 121] = "F10";
        $mol_keyboard_code[$mol_keyboard_code["F11"] = 122] = "F11";
        $mol_keyboard_code[$mol_keyboard_code["F12"] = 123] = "F12";
        $mol_keyboard_code[$mol_keyboard_code["numLock"] = 144] = "numLock";
        $mol_keyboard_code[$mol_keyboard_code["scrollLock"] = 145] = "scrollLock";
        $mol_keyboard_code[$mol_keyboard_code["semicolon"] = 186] = "semicolon";
        $mol_keyboard_code[$mol_keyboard_code["equals"] = 187] = "equals";
        $mol_keyboard_code[$mol_keyboard_code["comma"] = 188] = "comma";
        $mol_keyboard_code[$mol_keyboard_code["dash"] = 189] = "dash";
        $mol_keyboard_code[$mol_keyboard_code["period"] = 190] = "period";
        $mol_keyboard_code[$mol_keyboard_code["forwardSlash"] = 191] = "forwardSlash";
        $mol_keyboard_code[$mol_keyboard_code["graveAccent"] = 192] = "graveAccent";
        $mol_keyboard_code[$mol_keyboard_code["bracketOpen"] = 219] = "bracketOpen";
        $mol_keyboard_code[$mol_keyboard_code["slashBack"] = 220] = "slashBack";
        $mol_keyboard_code[$mol_keyboard_code["slashBackLeft"] = 226] = "slashBackLeft";
        $mol_keyboard_code[$mol_keyboard_code["bracketClose"] = 221] = "bracketClose";
        $mol_keyboard_code[$mol_keyboard_code["quoteSingle"] = 222] = "quoteSingle";
    })($mol_keyboard_code = $.$mol_keyboard_code || ($.$mol_keyboard_code = {}));
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Simple button.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
         */
        class $mol_button extends $.$mol_button {
            disabled() {
                return !this.enabled();
            }
            event_activate(next) {
                if (!next)
                    return;
                if (!this.enabled())
                    return;
                try {
                    this.event_click(next);
                    this.click(next);
                    this.status([null]);
                }
                catch (error) {
                    // Calling actions from catch section, if throwing promise breaks idempotency
                    Promise.resolve().then(() => this.status([error]));
                    $mol_fail_hidden(error);
                }
            }
            event_key_press(event) {
                if (event.keyCode === $mol_keyboard_code.enter) {
                    return this.activate(event);
                }
            }
            tab_index() {
                return this.enabled() ? super.tab_index() : -1;
            }
            error() {
                const error = this.status()?.[0];
                if (!error)
                    return '';
                if ($mol_promise_like(error)) {
                    return $mol_fail_hidden(error);
                }
                return this.$.$mol_error_message(error);
            }
            hint_safe() {
                try {
                    return this.hint();
                }
                catch (error) {
                    $mol_fail_log(error);
                    return '';
                }
            }
            sub_visible() {
                return [
                    ...this.error() ? [this.Speck()] : [],
                    ...this.sub(),
                ];
            }
        }
        $$.$mol_button = $mol_button;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/button.view.css", "[mol_button] {\n\tborder: none;\n\tfont: inherit;\n\tdisplay: inline-flex;\n\tflex-shrink: 0;\n\ttext-decoration: inherit;\n\tcursor: inherit;\n\tposition: relative;\n\tbox-sizing: border-box;\n\tword-break: normal;\n\tcursor: default;\n\tuser-select: none;\n\t-webkit-user-select: none;\n\tborder-radius: var(--mol_gap_round);\n\tbackground: transparent;\n\tcolor: inherit;\n}\n\n[mol_button]:where(:not(:disabled)):hover {\n\tz-index: var(--mol_layer_hover);\n}\n\n[mol_button]:focus {\n\toutline: none;\n\tz-index: var(--mol_layer_focus);\n}\n");
})($ || ($ = {}));

;
	($.$mol_button_typed) = class $mol_button_typed extends ($.$mol_button) {
		minimal_height(){
			return 40;
		}
		minimal_width(){
			return 40;
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/typed/typed.view.css", "[mol_button_typed] {\n\talign-content: center;\n\talign-items: center;\n\tpadding: var(--mol_gap_text);\n\tborder-radius: var(--mol_gap_round);\n\tgap: var(--mol_gap_space);\n\tuser-select: none;\n\tcursor: pointer;\n\tmin-width: 2.5rem;\n\tmin-height: 2.5rem;\n}\n\n[mol_button_typed][disabled] {\n\tpointer-events: none;\n}\n\n[mol_button_typed]:hover ,\n[mol_button_typed]:focus-visible {\n\tbox-shadow: inset 0 0 0 100vmax var(--mol_theme_hover);\n}\n\n[mol_button_typed]:active {\n\tcolor: var(--mol_theme_focus);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_button_minor) = class $mol_button_minor extends ($.$mol_button_typed) {};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/minor/minor.view.css", "[mol_button_minor]:where(:not([disabled])) {\n\tcolor: var(--mol_theme_control);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_check) = class $mol_check extends ($.$mol_button_minor) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		aria_checked(){
			return "false";
		}
		aria_role(){
			return "checkbox";
		}
		Icon(){
			return null;
		}
		title(){
			return "";
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		label(){
			return [(this.Title())];
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_check_checked": (this.checked()), 
				"aria-checked": (this.aria_checked()), 
				"role": (this.aria_role())
			};
		}
		sub(){
			return [(this.Icon()), (this.label())];
		}
	};
	($mol_mem(($.$mol_check.prototype), "checked"));
	($mol_mem(($.$mol_check.prototype), "Title"));


;
"use strict";
var $;
(function ($) {
    class $mol_dom_transfer extends $mol_object {
        native;
        static wrap(native) {
            return new this(native);
        }
        constructor(native) {
            super();
            this.native = native;
        }
        get(type) {
            return this.native.getData(type);
        }
        files() {
            return $mol_wire_sync(this.native.files);
        }
    }
    __decorate([
        $mol_action
    ], $mol_dom_transfer.prototype, "files", null);
    __decorate([
        $mol_action
    ], $mol_dom_transfer, "wrap", null);
    $.$mol_dom_transfer = $mol_dom_transfer;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_dom_event extends $mol_object {
        native;
        static wrap(event) {
            return new this(event);
        }
        constructor(native) {
            super();
            this.native = native;
        }
        prevented(next) {
            if (next)
                this.native.preventDefault();
            return this.native.defaultPrevented;
        }
        transfer() {
            const transfer = this.native instanceof ClipboardEvent ? this.native.clipboardData
                : this.native instanceof DragEvent ? this.native.dataTransfer
                    : null;
            return transfer && $mol_dom_transfer.wrap(transfer);
        }
    }
    __decorate([
        $mol_action
    ], $mol_dom_event.prototype, "prevented", null);
    __decorate([
        $mol_action
    ], $mol_dom_event.prototype, "transfer", null);
    __decorate([
        $mol_action
    ], $mol_dom_event, "wrap", null);
    $.$mol_dom_event = $mol_dom_event;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/check.css", "[mol_check] {\n\tflex: 0 0 auto;\n\tjustify-content: flex-start;\n\talign-content: center;\n\t/* align-items: flex-start; */\n\tborder: none;\n\tfont-weight: inherit;\n\tbox-shadow: none;\n\ttext-align: start;\n\tdisplay: inline-flex;\n\tflex-wrap: nowrap;\n}\n\n[mol_check_title] {\n\tflex-shrink: 1;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Checkbox UI component. See Variants for more concrete implementations.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_box_demo
         */
        class $mol_check extends $.$mol_check {
            click(next) {
                const event = next ? $mol_dom_event.wrap(next) : null;
                if (event?.prevented())
                    return;
                event?.prevented(true);
                this.checked(!this.checked());
            }
            sub() {
                return [
                    ...$mol_maybe(this.Icon()),
                    ...this.label(),
                ];
            }
            label() {
                return this.title() ? super.label() : [];
            }
            aria_checked() {
                return String(this.checked());
            }
        }
        $$.$mol_check = $mol_check;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_svg) = class $mol_svg extends ($.$mol_view) {
		dom_name(){
			return "svg";
		}
		dom_name_space(){
			return "http://www.w3.org/2000/svg";
		}
		font_size(){
			return 16;
		}
		font_family(){
			return "";
		}
		style_size(){
			return {};
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Base SVG component to display SVG images or icons. */
        class $mol_svg extends $.$mol_svg {
            computed_style() {
                const win = this.$.$mol_dom_context;
                const style = win.getComputedStyle(this.dom_node());
                if (!style['font-size'])
                    $mol_state_time.now(0);
                return style;
            }
            font_size() {
                return parseInt(this.computed_style()['font-size']) || 16;
            }
            font_family() {
                return this.computed_style()['font-family'];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_svg.prototype, "computed_style", null);
        __decorate([
            $mol_mem
        ], $mol_svg.prototype, "font_size", null);
        __decorate([
            $mol_mem
        ], $mol_svg.prototype, "font_family", null);
        $$.$mol_svg = $mol_svg;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_svg_root) = class $mol_svg_root extends ($.$mol_svg) {
		view_box(){
			return "0 0 100 100";
		}
		aspect(){
			return "xMidYMid";
		}
		dom_name(){
			return "svg";
		}
		attr(){
			return {
				...(super.attr()), 
				"viewBox": (this.view_box()), 
				"preserveAspectRatio": (this.aspect())
			};
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/svg/root/root.view.css", "[mol_svg_root] {\n\toverflow: hidden;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_svg_path) = class $mol_svg_path extends ($.$mol_svg) {
		geometry(){
			return "";
		}
		dom_name(){
			return "path";
		}
		attr(){
			return {...(super.attr()), "d": (this.geometry())};
		}
	};


;
"use strict";


;
	($.$mol_icon) = class $mol_icon extends ($.$mol_svg_root) {
		path(){
			return "";
		}
		Path(){
			const obj = new this.$.$mol_svg_path();
			(obj.geometry) = () => ((this.path()));
			return obj;
		}
		view_box(){
			return "0 0 24 24";
		}
		minimal_width(){
			return 16;
		}
		minimal_height(){
			return 16;
		}
		sub(){
			return [(this.Path())];
		}
	};
	($mol_mem(($.$mol_icon.prototype), "Path"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/icon/icon.view.css", "[mol_icon] {\n\tfill: currentColor;\n\tstroke: none;\n\twidth: 1em;\n\theight: 1.5em;\n\tflex: 0 0 auto;\n\tvertical-align: top;\n\tdisplay: inline-block;\n\tfilter: drop-shadow(0px 1px 1px var(--mol_theme_back));\n\ttransform-origin: center;\n}\n\n[mol_icon_path] {\n\ttransform-origin: center;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_icon_chevron) = class $mol_icon_chevron extends ($.$mol_icon) {
		path(){
			return "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z";
		}
	};


;
"use strict";


;
	($.$mol_check_expand) = class $mol_check_expand extends ($.$mol_check) {
		level_style(){
			return "0px";
		}
		expanded(next){
			if(next !== undefined) return next;
			return false;
		}
		expandable(){
			return false;
		}
		Icon(){
			const obj = new this.$.$mol_icon_chevron();
			return obj;
		}
		level(){
			return 0;
		}
		style(){
			return {...(super.style()), "paddingLeft": (this.level_style())};
		}
		checked(next){
			return (this.expanded(next));
		}
		enabled(){
			return (this.expandable());
		}
	};
	($mol_mem(($.$mol_check_expand.prototype), "expanded"));
	($mol_mem(($.$mol_check_expand.prototype), "Icon"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Expander for trees, lists, etc
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_expand_demo
         */
        class $mol_check_expand extends $.$mol_check_expand {
            level_style() {
                return `${this.level() * 1 - 1}rem`;
            }
            expandable() {
                return this.expanded() !== null;
            }
        }
        $$.$mol_check_expand = $mol_check_expand;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/expand/expand.view.css", "[mol_check_expand] {\n\tmin-width: 20px;\n}\n\n:where([mol_check_expand][disabled]) [mol_check_expand_icon] {\n\tvisibility: hidden;\n}\n\n[mol_check_expand_icon] {\n\tbox-shadow: none;\n\tmargin-inline-start: -0.375rem;\n}\n[mol_check_expand_icon] {\n\ttransform: rotateZ(0deg);\n}\n\n:where([mol_check_checked]) [mol_check_expand_icon] {\n\ttransform: rotateZ(90deg);\n}\n\n[mol_check_expand_icon] {\n\tvertical-align: text-top;\n}\n\n[mol_check_expand_label] {\n\tmargin-inline-start: 0;\n}\n");
})($ || ($ = {}));

;
	($.$mol_expander) = class $mol_expander extends ($.$mol_list) {
		expanded(next){
			if(next !== undefined) return next;
			return false;
		}
		expandable(){
			return true;
		}
		label(){
			return [(this.title())];
		}
		Trigger(){
			const obj = new this.$.$mol_check_expand();
			(obj.checked) = (next) => ((this.expanded(next)));
			(obj.expandable) = () => ((this.expandable()));
			(obj.label) = () => ((this.label()));
			return obj;
		}
		Tools(){
			return null;
		}
		Label(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Trigger()), (this.Tools())]);
			return obj;
		}
		content(){
			return [];
		}
		Content(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ((this.content()));
			return obj;
		}
		rows(){
			return [(this.Label()), (this.Content())];
		}
	};
	($mol_mem(($.$mol_expander.prototype), "expanded"));
	($mol_mem(($.$mol_expander.prototype), "Trigger"));
	($mol_mem(($.$mol_expander.prototype), "Label"));
	($mol_mem(($.$mol_expander.prototype), "Content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Component which expands any content on title click.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_expander_demo
         */
        class $mol_expander extends $.$mol_expander {
            rows() {
                return [
                    this.Label(),
                    ...this.expanded() ? [this.Content()] : []
                ];
            }
            expandable() {
                return this.content().length > 0;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_expander.prototype, "rows", null);
        $$.$mol_expander = $mol_expander;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/expander/expander.view.css", "[mol_expander] {\n\tflex-direction: column;\n}\n\n[mol_expander_label] {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tborder-radius: var(--mol_gap_round);\n}\n\n[mol_expander_trigger] {\n\tflex: auto;\n\tposition: relative;\n}\n");
})($ || ($ = {}));

;
	($.$app_mps_consortium) = class $app_mps_consortium extends ($.$mol_view) {
		Back(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "home"});
			(obj.title) = () => ("Главная / Консорциум");
			return obj;
		}
		Kicker(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["МОСПРОМСТРОЙ · СТРОИТЕЛЬНЫЙ КОНСОРЦИУМ"]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h1");
			(obj.sub) = () => (["Вместе мы создаём то, что меняет мир!"]);
			return obj;
		}
		Lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Объединяем руководителей строительных, проектных и производственных компаний, чтобы находить новые возможности, создавать совместные проекты и развивать территории России."]);
			return obj;
		}
		Manifest_jump(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("#manifest");
			(obj.uri_toggle) = () => ("#manifest");
			(obj.title) = () => ("Открыть манифест");
			return obj;
		}
		Benefits_jump(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("#benefits");
			(obj.uri_toggle) = () => ("#benefits");
			(obj.title) = () => ("Зачем объединяться?");
			return obj;
		}
		Actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Manifest_jump()), (this.Benefits_jump())]);
			return obj;
		}
		Hero_main(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Back()), 
				(this.Kicker()), 
				(this.Title()), 
				(this.Lead()), 
				(this.Actions())
			]);
			return obj;
		}
		Aside_label(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["НАША ИДЕЯ"]);
			return obj;
		}
		Aside_text(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => (["Сильные компании. Общие возможности. Единое управление."]);
			return obj;
		}
		Aside_note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Самостоятельность каждого · результат вместе"]);
			return obj;
		}
		Aside(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Aside_label()), 
				(this.Aside_text()), 
				(this.Aside_note())
			]);
			return obj;
		}
		Hero_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Hero_main()), (this.Aside())]);
			return obj;
		}
		Hero(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Hero_box())]);
			return obj;
		}
		Benefits_eyebrow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Интерес руководителя"]);
			return obj;
		}
		Benefits_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Что меняется, когда мы сотрудничаем?"]);
			return obj;
		}
		Card1_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["01"]);
			return obj;
		}
		Card1_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Проекты крупнее"]);
			return obj;
		}
		Card1_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Объединяем компетенции и ресурсы для задач, которые трудно взять одной компании."]);
			return obj;
		}
		Card1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card1_num()), 
				(this.Card1_title()), 
				(this.Card1_text())
			]);
			return obj;
		}
		Card2_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["02"]);
			return obj;
		}
		Card2_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Решения быстрее"]);
			return obj;
		}
		Card2_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Обсуждаем вопросы с руководителями, которые уже прошли похожий путь."]);
			return obj;
		}
		Card2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card2_num()), 
				(this.Card2_title()), 
				(this.Card2_text())
			]);
			return obj;
		}
		Card3_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["03"]);
			return obj;
		}
		Card3_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Бизнес сильнее"]);
			return obj;
		}
		Card3_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Новые связи, обмен опытом и общие инициативы — с сохранением самостоятельности."]);
			return obj;
		}
		Card3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card3_num()), 
				(this.Card3_title()), 
				(this.Card3_text())
			]);
			return obj;
		}
		Cards(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Card1()), 
				(this.Card2()), 
				(this.Card3())
			]);
			return obj;
		}
		Line(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Мы соперничаем качеством решений и исполнения, а не снижением цены."]);
			return obj;
		}
		Benefits_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Benefits_eyebrow()), 
				(this.Benefits_title()), 
				(this.Cards()), 
				(this.Line())
			]);
			return obj;
		}
		Benefits(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({...(this.$.$mol_view.prototype.attr.call(obj)), "id": "benefits"});
			(obj.sub) = () => ([(this.Benefits_box())]);
			return obj;
		}
		Manifest_eyebrow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Идея, которой больше двух столетий"]);
			return obj;
		}
		Manifest_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Почему люди продолжают объединяться?"]);
			return obj;
		}
		Manifest_lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Когда-то ремесленники складывали средства, чтобы вместе получить то, что одному было недоступно. Сегодня руководители компаний объединяют опыт, производство, технологии и управленческие решения."]);
			return obj;
		}
		Manifest_tease(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["В 1761 году шотландские ткачи создали одно из ранних документированных кооперативных объединений. В 1844 году Рочдейлские пионеры заложили основы современного кооперативного движения. А сама практика совместного труда возникла задолго до этих дат."]);
			return obj;
		}
		M1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Мы верим, что самостоятельность и сотрудничество усиливают друг друга. У каждой компании есть собственный опыт, команда, производственные возможности и репутация. Объединяясь, мы превращаем отдельные пальцы в сильную руку: каждый сохраняет свою роль, а вместе мы способны на большее."]);
			return obj;
		}
		M2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["История кооперации учит простому: люди и предприятия, которые находят общую задачу и умеют договариваться, получают новые возможности. Для нас это современный подход к строительству и управлению проектами."]);
			return obj;
		}
		M3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Мы объединяем строительные компании и кооперативы, проектные бюро, инженерные, инжиниринговые и производственные организации, собственников земли и тех, кто видит будущее территорий."]);
			return obj;
		}
		M4(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Наша цель — развивать территории России: строить дома и поселения, производственные объекты, инженерную и общественную инфраструктуру."]);
			return obj;
		}
		M5(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Сотрудничество требует ясных правил. Поэтому мы развиваем единый центр координации: ответственность по договору, подбор компетенций, согласованные сроки, бюджет, контроль этапов и качества."]);
			return obj;
		}
		M6(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Нам важны не случайные контакты, а долгосрочные деловые отношения. Мы приглашаем руководителей компаний, которые готовы не только получать возможности, но и создавать их для других участников."]);
			return obj;
		}
		Manifest_cta_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => (["Узнал в этом подходе себя?"]);
			return obj;
		}
		Manifest_cta_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Представь компанию. Первое знакомство — разговор о твоих задачах, опыте и взаимных интересах."]);
			return obj;
		}
		Manifest_join(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "join"});
			(obj.title) = () => ("Представить свою компанию");
			return obj;
		}
		Manifest_tg(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("https://t.me/mospromstroy_bot");
			(obj.uri_toggle) = () => ("https://t.me/mospromstroy_bot");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("Или обсудить лично в Telegram");
			return obj;
		}
		Manifest_cta(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Manifest_cta_title()), 
				(this.Manifest_cta_text()), 
				(this.Manifest_join()), 
				(this.Manifest_tg())
			]);
			return obj;
		}
		Manifest_end(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Свет знаний расширяет возможности."]);
			return obj;
		}
		Manifest_content(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.M1()), 
				(this.M2()), 
				(this.M3()), 
				(this.M4()), 
				(this.M5()), 
				(this.M6()), 
				(this.Manifest_cta()), 
				(this.Manifest_end())
			]);
			return obj;
		}
		Manifest_body(){
			const obj = new this.$.$mol_expander();
			(obj.title) = () => ("Прочитать манифест консорциума «МОСПРОМСТРОЙ»");
			(obj.content) = () => ([(this.Manifest_content())]);
			return obj;
		}
		Manifest_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Manifest_eyebrow()), 
				(this.Manifest_title()), 
				(this.Manifest_lead()), 
				(this.Manifest_tease()), 
				(this.Manifest_body())
			]);
			return obj;
		}
		Manifest(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({...(this.$.$mol_view.prototype.attr.call(obj)), "id": "manifest"});
			(obj.sub) = () => ([(this.Manifest_box())]);
			return obj;
		}
		Management_eyebrow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Для заказчика"]);
			return obj;
		}
		Management_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Много исполнителей. Один центр управления."]);
			return obj;
		}
		Management_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["МОСПРОМСТРОЙ формирует пул компетентных компаний и выстраивает взаимодействие под конкретный строительный проект. Заказчик обращается в единый центр, а не собирает исполнителей по отдельности."]);
			return obj;
		}
		Management_note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Модель работы: договор с уполномоченной компанией МОСПРОМСТРОЙ, распределение задач между участниками, управление графиком, бюджетом и качеством."]);
			return obj;
		}
		Management_link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "contact"});
			(obj.title) = () => ("Обсудить строительный проект →");
			return obj;
		}
		Management_copy(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Management_eyebrow()), 
				(this.Management_title()), 
				(this.Management_text()), 
				(this.Management_note()), 
				(this.Management_link())
			]);
			return obj;
		}
		Flow1_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["01"]);
			return obj;
		}
		Flow1_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Принимаем задачу"]);
			return obj;
		}
		Flow1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Flow1_num()), (this.Flow1_text())]);
			return obj;
		}
		Flow2_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["02"]);
			return obj;
		}
		Flow2_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Формируем команду"]);
			return obj;
		}
		Flow2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Flow2_num()), (this.Flow2_text())]);
			return obj;
		}
		Flow3_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["03"]);
			return obj;
		}
		Flow3_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Планируем и координируем"]);
			return obj;
		}
		Flow3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Flow3_num()), (this.Flow3_text())]);
			return obj;
		}
		Flow4_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["04"]);
			return obj;
		}
		Flow4_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Контролируем исполнение"]);
			return obj;
		}
		Flow4(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Flow4_num()), (this.Flow4_text())]);
			return obj;
		}
		Flow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Flow1()), 
				(this.Flow2()), 
				(this.Flow3()), 
				(this.Flow4())
			]);
			return obj;
		}
		Management_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Management_copy()), (this.Flow())]);
			return obj;
		}
		Management(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Management_box())]);
			return obj;
		}
		Next_eyebrow(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["С чего начинается участие"]);
			return obj;
		}
		Next_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Не заявка на вступление. Сначала знакомство."]);
			return obj;
		}
		Next_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Расскажи о своей компании, специализации и целях. Мы обсудим, где наши возможности дополняют друг друга. Затем определим формат сотрудничества и совместные проекты."]);
			return obj;
		}
		Next_join(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "join"});
			(obj.title) = () => ("Представить компанию");
			return obj;
		}
		Next_partners(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "partners"});
			(obj.title) = () => ("Условия сотрудничества");
			return obj;
		}
		Next_actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Next_join()), (this.Next_partners())]);
			return obj;
		}
		Next_copy(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Next_eyebrow()), 
				(this.Next_title()), 
				(this.Next_text()), 
				(this.Next_actions())
			]);
			return obj;
		}
		Next_image(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ("./app/mps/assets/consortium-team-meeting.webp");
			(obj.title) = () => ("Встреча представителей строительных компетенций");
			return obj;
		}
		Next_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Next_copy()), (this.Next_image())]);
			return obj;
		}
		Next(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Next_box())]);
			return obj;
		}
		End_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Будущее территорий строят те, кто умеет действовать вместе."]);
			return obj;
		}
		End_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Приглашаем строительные, проектные, инженерные, инжиниринговые и производственные компании к первому разговору."]);
			return obj;
		}
		End_join(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "join"});
			(obj.title) = () => ("Начать знакомство");
			return obj;
		}
		End_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.End_title()), 
				(this.End_text()), 
				(this.End_join())
			]);
			return obj;
		}
		End(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.End_box())]);
			return obj;
		}
		sub(){
			return [
				(this.Hero()), 
				(this.Benefits()), 
				(this.Manifest()), 
				(this.Management()), 
				(this.Next()), 
				(this.End())
			];
		}
	};
	($mol_mem(($.$app_mps_consortium.prototype), "Back"));
	($mol_mem(($.$app_mps_consortium.prototype), "Kicker"));
	($mol_mem(($.$app_mps_consortium.prototype), "Title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Lead"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_jump"));
	($mol_mem(($.$app_mps_consortium.prototype), "Benefits_jump"));
	($mol_mem(($.$app_mps_consortium.prototype), "Actions"));
	($mol_mem(($.$app_mps_consortium.prototype), "Hero_main"));
	($mol_mem(($.$app_mps_consortium.prototype), "Aside_label"));
	($mol_mem(($.$app_mps_consortium.prototype), "Aside_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Aside_note"));
	($mol_mem(($.$app_mps_consortium.prototype), "Aside"));
	($mol_mem(($.$app_mps_consortium.prototype), "Hero_box"));
	($mol_mem(($.$app_mps_consortium.prototype), "Hero"));
	($mol_mem(($.$app_mps_consortium.prototype), "Benefits_eyebrow"));
	($mol_mem(($.$app_mps_consortium.prototype), "Benefits_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card1_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card1_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card1_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card1"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card2_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card2_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card2_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card2"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card3_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card3_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card3_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Card3"));
	($mol_mem(($.$app_mps_consortium.prototype), "Cards"));
	($mol_mem(($.$app_mps_consortium.prototype), "Line"));
	($mol_mem(($.$app_mps_consortium.prototype), "Benefits_box"));
	($mol_mem(($.$app_mps_consortium.prototype), "Benefits"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_eyebrow"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_lead"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_tease"));
	($mol_mem(($.$app_mps_consortium.prototype), "M1"));
	($mol_mem(($.$app_mps_consortium.prototype), "M2"));
	($mol_mem(($.$app_mps_consortium.prototype), "M3"));
	($mol_mem(($.$app_mps_consortium.prototype), "M4"));
	($mol_mem(($.$app_mps_consortium.prototype), "M5"));
	($mol_mem(($.$app_mps_consortium.prototype), "M6"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_cta_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_cta_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_join"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_tg"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_cta"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_end"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_content"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_body"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest_box"));
	($mol_mem(($.$app_mps_consortium.prototype), "Manifest"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_eyebrow"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_note"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_link"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_copy"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow1_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow1_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow1"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow2_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow2_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow2"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow3_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow3_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow3"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow4_num"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow4_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow4"));
	($mol_mem(($.$app_mps_consortium.prototype), "Flow"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management_box"));
	($mol_mem(($.$app_mps_consortium.prototype), "Management"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_eyebrow"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_join"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_partners"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_actions"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_copy"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_image"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next_box"));
	($mol_mem(($.$app_mps_consortium.prototype), "Next"));
	($mol_mem(($.$app_mps_consortium.prototype), "End_title"));
	($mol_mem(($.$app_mps_consortium.prototype), "End_text"));
	($mol_mem(($.$app_mps_consortium.prototype), "End_join"));
	($mol_mem(($.$app_mps_consortium.prototype), "End_box"));
	($mol_mem(($.$app_mps_consortium.prototype), "End"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/consortium/consortium.view.css", "[app_mps_consortium] {\n\tflex-direction: column;\n\twidth: 100%;\n}\n\n[app_mps_consortium_hero] {\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tpadding: 64px 0 72px;\n}\n\n[app_mps_consortium_hero_box],\n[app_mps_consortium_benefits_box],\n[app_mps_consortium_manifest_box],\n[app_mps_consortium_management_box],\n[app_mps_consortium_next_box],\n[app_mps_consortium_end_box] {\n\twidth: min(1320px, calc(100% - 64px));\n\tmargin: 0 auto;\n}\n\n[app_mps_consortium_hero_box] {\n\tdisplay: grid;\n\tgrid-template-columns: 1.4fr 0.8fr;\n\tgap: 40px;\n\talign-items: stretch;\n}\n\n[app_mps_consortium_hero_main],\n[app_mps_consortium_aside],\n[app_mps_consortium_benefits_box],\n[app_mps_consortium_manifest_box],\n[app_mps_consortium_management_copy],\n[app_mps_consortium_next_copy],\n[app_mps_consortium_end_box] {\n\tflex-direction: column;\n}\n\n[app_mps_consortium_back] {\n\tcolor: #ffd67a;\n\ttext-decoration: none;\n\tfont-size: 13px;\n\tfont-weight: 700;\n\tmargin: 0 0 18px;\n\talign-self: flex-start;\n}\n\n[app_mps_consortium_kicker],\n[app_mps_consortium_benefits_eyebrow],\n[app_mps_consortium_manifest_eyebrow],\n[app_mps_consortium_management_eyebrow],\n[app_mps_consortium_next_eyebrow] {\n\tfont-size: 17px;\n\tletter-spacing: 0.1em;\n\tfont-weight: 800;\n\tline-height: 1.4;\n\tcolor: #ffd67a;\n\tmargin: 0 0 16px;\n}\n\n[app_mps_consortium_benefits_eyebrow],\n[app_mps_consortium_manifest_eyebrow],\n[app_mps_consortium_management_eyebrow],\n[app_mps_consortium_next_eyebrow] {\n\tcolor: #a17b28;\n}\n\n[app_mps_consortium_title] {\n\tmargin: 0 0 18px;\n\tfont-size: clamp(34px, 4.2vw, 58px);\n\tletter-spacing: -0.045em;\n\tline-height: 1.1;\n\tfont-weight: 750;\n\tmax-width: 14em;\n}\n\n[app_mps_consortium_lead] {\n\tmax-width: 40rem;\n\tcolor: #d5e2e8;\n\tfont-size: 18px;\n\tline-height: 1.65;\n\tmargin: 0 0 28px;\n}\n\n[app_mps_consortium_actions],\n[app_mps_consortium_next_actions] {\n\tgap: 12px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_consortium_manifest_jump],\n[app_mps_consortium_next_join],\n[app_mps_consortium_manifest_join],\n[app_mps_consortium_end_join] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tpadding: 14px 20px;\n\tbackground: #f6c858;\n\tcolor: #142630;\n\tfont-weight: 800;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n}\n\n[app_mps_consortium_benefits_jump],\n[app_mps_consortium_next_partners] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tpadding: 14px 20px;\n\tborder: 1px solid #ffffff8c;\n\tcolor: #fff;\n\tfont-weight: 700;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n}\n\n[app_mps_consortium_next_partners] {\n\tborder-color: #10263555;\n\tcolor: #102635;\n}\n\n[app_mps_consortium_aside] {\n\tbackground: #123344;\n\tborder-radius: 8px;\n\tpadding: 28px;\n\tjustify-content: center;\n\tgap: 14px;\n}\n\n[app_mps_consortium_aside_label] {\n\tfont-size: 17px;\n\tletter-spacing: 0.1em;\n\tfont-weight: 800;\n\tline-height: 1.4;\n\tcolor: #ffd67a;\n}\n\n[app_mps_consortium_aside_text] {\n\tfont-size: 28px;\n\tline-height: 1.25;\n\tletter-spacing: -0.03em;\n}\n\n[app_mps_consortium_aside_note] {\n\tcolor: #9eb3bc;\n\tfont-size: 14px;\n}\n\n[app_mps_consortium_benefits],\n[app_mps_consortium_management] {\n\tpadding: 72px 0;\n\tbackground: #fff;\n}\n\n[app_mps_consortium_manifest],\n[app_mps_consortium_next] {\n\tpadding: 72px 0;\n\tbackground: #f3f4f1;\n}\n\n[app_mps_consortium_benefits_title],\n[app_mps_consortium_manifest_title],\n[app_mps_consortium_management_title],\n[app_mps_consortium_next_title],\n[app_mps_consortium_end_title] {\n\tmargin: 0 0 24px;\n\tfont-size: clamp(28px, 3vw, 42px);\n\tletter-spacing: -0.02em;\n\tline-height: 1.25;\n\tfont-weight: 750;\n\tcolor: #102635;\n\tmax-width: 16em;\n}\n\n[app_mps_consortium_cards] {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(3, minmax(0, 1fr));\n\tgap: 16px;\n\tmargin: 0 0 24px;\n}\n\n[app_mps_consortium_card1],\n[app_mps_consortium_card2],\n[app_mps_consortium_card3] {\n\tflex-direction: column;\n\tpadding: 24px;\n\tbackground: #f7f7f4;\n\tborder-top: 3px solid #d4ac50;\n\tgap: 10px;\n}\n\n[app_mps_consortium_card1_num],\n[app_mps_consortium_card2_num],\n[app_mps_consortium_card3_num] {\n\tfont-weight: 800;\n\tcolor: #ae842a;\n}\n\n[app_mps_consortium_card1_title],\n[app_mps_consortium_card2_title],\n[app_mps_consortium_card3_title] {\n\tmargin: 0;\n\tfont-size: 22px;\n}\n\n[app_mps_consortium_card1_text],\n[app_mps_consortium_card2_text],\n[app_mps_consortium_card3_text],\n[app_mps_consortium_manifest_lead],\n[app_mps_consortium_manifest_tease],\n[app_mps_consortium_management_text],\n[app_mps_consortium_management_note],\n[app_mps_consortium_next_text],\n[app_mps_consortium_end_text],\n[app_mps_consortium_m1],\n[app_mps_consortium_m2],\n[app_mps_consortium_m3],\n[app_mps_consortium_m4],\n[app_mps_consortium_m5],\n[app_mps_consortium_m6] {\n\tcolor: #54656a;\n\tfont-size: 16px;\n\tline-height: 1.65;\n}\n\n[app_mps_consortium_line] {\n\tfont-weight: 700;\n\tcolor: #102635;\n}\n\n[app_mps_consortium_manifest_box] {\n\tmax-width: 820px;\n\tmargin-left: auto;\n\tmargin-right: auto;\n\tflex-direction: column;\n}\n\n[app_mps_consortium_manifest_lead] {\n\tmargin: 0 0 16px;\n\tfont-size: 18px;\n}\n\n[app_mps_consortium_manifest_tease] {\n\tmargin: 0 0 24px;\n}\n\n[app_mps_consortium_manifest_content] {\n\tflex-direction: column;\n\tgap: 14px;\n\tpadding: 8px 0 0;\n}\n\n[app_mps_consortium_manifest_cta] {\n\tflex-direction: column;\n\tgap: 10px;\n\tpadding: 20px;\n\tbackground: #fff;\n\tborder-radius: 6px;\n\tmargin-top: 8px;\n}\n\n[app_mps_consortium_manifest_tg] {\n\tcolor: #ae842a;\n\tfont-weight: 700;\n\ttext-decoration: none;\n}\n\n[app_mps_consortium_manifest_end] {\n\tfont-weight: 800;\n\tcolor: #102635;\n\tmargin-top: 8px;\n}\n\n[app_mps_consortium_management_box],\n[app_mps_consortium_next_box] {\n\tdisplay: grid;\n\tgrid-template-columns: 1.1fr 0.9fr;\n\tgap: 40px;\n\talign-items: center;\n}\n\n[app_mps_consortium_management_link] {\n\tcolor: #173241;\n\tfont-weight: 800;\n\ttext-decoration: none;\n\tborder-bottom: 2px solid #dbb056;\n\tpadding-bottom: 6px;\n\talign-self: flex-start;\n\tmargin-top: 18px;\n}\n\n[app_mps_consortium_flow] {\n\tflex-direction: column;\n\tgap: 12px;\n}\n\n[app_mps_consortium_flow1],\n[app_mps_consortium_flow2],\n[app_mps_consortium_flow3],\n[app_mps_consortium_flow4] {\n\talign-items: center;\n\tgap: 16px;\n\tpadding: 18px 20px;\n\tbackground: #f3f4f1;\n\tborder-radius: 6px;\n}\n\n[app_mps_consortium_flow1_num],\n[app_mps_consortium_flow2_num],\n[app_mps_consortium_flow3_num],\n[app_mps_consortium_flow4_num] {\n\tfont-weight: 800;\n\tcolor: #ae842a;\n\tmin-width: 2em;\n}\n\n[app_mps_consortium_flow1_text],\n[app_mps_consortium_flow2_text],\n[app_mps_consortium_flow3_text],\n[app_mps_consortium_flow4_text] {\n\tfont-weight: 700;\n\tcolor: #102635;\n}\n\n[app_mps_consortium_next_image] {\n\twidth: 100%;\n\theight: 360px;\n\tobject-fit: cover;\n\tborder-radius: 8px;\n}\n\n[app_mps_consortium_end] {\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tpadding: 72px 0;\n}\n\n[app_mps_consortium_end_title] {\n\tcolor: #fff;\n\tmax-width: 14em;\n}\n\n[app_mps_consortium_end_text] {\n\tcolor: #c9d7dd;\n\tmargin: 0 0 24px;\n\tmax-width: 40rem;\n}\n\n@media (max-width: 950px) {\n\t[app_mps_consortium_hero_box],\n\t[app_mps_consortium_management_box],\n\t[app_mps_consortium_next_box],\n\t[app_mps_consortium_cards] {\n\t\tgrid-template-columns: 1fr;\n\t}\n}\n\n@media (max-width: 650px) {\n\t[app_mps_consortium_hero_box],\n\t[app_mps_consortium_benefits_box],\n\t[app_mps_consortium_manifest_box],\n\t[app_mps_consortium_management_box],\n\t[app_mps_consortium_next_box],\n\t[app_mps_consortium_end_box] {\n\t\twidth: calc(100% - 36px);\n\t}\n\t[app_mps_consortium_actions],\n\t[app_mps_consortium_next_actions] {\n\t\tflex-direction: column;\n\t}\n\t[app_mps_consortium_manifest_jump],\n\t[app_mps_consortium_benefits_jump],\n\t[app_mps_consortium_next_join],\n\t[app_mps_consortium_next_partners],\n\t[app_mps_consortium_end_join] {\n\t\twidth: 100%;\n\t\tjustify-content: center;\n\t}\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$app_mps_contact) = class $app_mps_contact extends ($.$mol_view) {
		Label(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Контакт и деловое предложение"]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h1");
			(obj.sub) = () => (["Расскажите о вашей задаче"]);
			return obj;
		}
		Lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Строительство, проектирование, инженерные измерения, снабжение или развитие территории. Для первого разговора достаточно описания задачи, региона и желаемых сроков."]);
			return obj;
		}
		Telegram(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("https://t.me/mospromstroy_bot");
			(obj.uri_toggle) = () => ("https://t.me/mospromstroy_bot");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("Написать в Telegram ↗");
			return obj;
		}
		Phone(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("tel:+74951287750");
			(obj.uri_toggle) = () => ("tel:+74951287750");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("+7 (495) 128-77-50");
			return obj;
		}
		Email(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("mailto:info@mospromstroy.ru");
			(obj.uri_toggle) = () => ("mailto:info@mospromstroy.ru");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("info@mospromstroy.ru");
			return obj;
		}
		Actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Telegram()), 
				(this.Phone()), 
				(this.Email())
			]);
			return obj;
		}
		Hero_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Label()), 
				(this.Title()), 
				(this.Lead()), 
				(this.Actions())
			]);
			return obj;
		}
		Hero(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Hero_box())]);
			return obj;
		}
		Kicker(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["ДЛЯ БЫСТРОГО СТАРТА"]);
			return obj;
		}
		Prep_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => (["Что подготовить к первому разговору"]);
			return obj;
		}
		Item1_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["01"]);
			return obj;
		}
		Item1_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Какая задача?"]);
			return obj;
		}
		Item1_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Назначение объекта или вид услуги, примерная площадь или объём работ. Готовый проект для первого разговора необязателен."]);
			return obj;
		}
		Item1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Item1_num()), 
				(this.Item1_title()), 
				(this.Item1_text())
			]);
			return obj;
		}
		Item2_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["02"]);
			return obj;
		}
		Item2_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Где и когда?"]);
			return obj;
		}
		Item2_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Город или регион, наличие участка и ориентировочные сроки."]);
			return obj;
		}
		Item2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Item2_num()), 
				(this.Item2_title()), 
				(this.Item2_text())
			]);
			return obj;
		}
		Item3_num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["03"]);
			return obj;
		}
		Item3_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Что уже готово?"]);
			return obj;
		}
		Item3_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Техническое задание, чертежи, спецификация или только идея — подойдёт любой исходный этап."]);
			return obj;
		}
		Item3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Item3_num()), 
				(this.Item3_title()), 
				(this.Item3_text())
			]);
			return obj;
		}
		Grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Item1()), 
				(this.Item2()), 
				(this.Item3())
			]);
			return obj;
		}
		Call_title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => (["Первый шаг — разговор"]);
			return obj;
		}
		Call_text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => (["Звоните, пишите на почту или в Telegram. После уточнения задачи согласуем дальнейшие действия и необходимую документацию."]);
			return obj;
		}
		Call_link(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("https://t.me/mospromstroy_bot");
			(obj.uri_toggle) = () => ("https://t.me/mospromstroy_bot");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("Написать в Telegram ↗");
			return obj;
		}
		Call_phone(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("tel:+74951287750");
			(obj.uri_toggle) = () => ("tel:+74951287750");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("+7 (495) 128-77-50");
			return obj;
		}
		Call_email(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ("mailto:info@mospromstroy.ru");
			(obj.uri_toggle) = () => ("mailto:info@mospromstroy.ru");
			(obj.relation) = () => ("noopener noreferrer");
			(obj.title) = () => ("info@mospromstroy.ru");
			return obj;
		}
		Call_actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Call_link()), 
				(this.Call_phone()), 
				(this.Call_email())
			]);
			return obj;
		}
		Privacy(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "privacy"});
			(obj.title) = () => ("Политика ПДн");
			return obj;
		}
		Consent(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ({"page": "consent"});
			(obj.title) = () => ("Текст согласия");
			return obj;
		}
		Legal_note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				"Отправляя обращение, вы соглашаетесь на обработку персональных данных для ответа. ", 
				(this.Privacy()), 
				" · ", 
				(this.Consent())
			]);
			return obj;
		}
		Call(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Call_title()), 
				(this.Call_text()), 
				(this.Call_actions()), 
				(this.Legal_note())
			]);
			return obj;
		}
		Prep_box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Kicker()), 
				(this.Prep_title()), 
				(this.Grid()), 
				(this.Call())
			]);
			return obj;
		}
		Prep(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Prep_box())]);
			return obj;
		}
		sub(){
			return [(this.Hero()), (this.Prep())];
		}
	};
	($mol_mem(($.$app_mps_contact.prototype), "Label"));
	($mol_mem(($.$app_mps_contact.prototype), "Title"));
	($mol_mem(($.$app_mps_contact.prototype), "Lead"));
	($mol_mem(($.$app_mps_contact.prototype), "Telegram"));
	($mol_mem(($.$app_mps_contact.prototype), "Phone"));
	($mol_mem(($.$app_mps_contact.prototype), "Email"));
	($mol_mem(($.$app_mps_contact.prototype), "Actions"));
	($mol_mem(($.$app_mps_contact.prototype), "Hero_box"));
	($mol_mem(($.$app_mps_contact.prototype), "Hero"));
	($mol_mem(($.$app_mps_contact.prototype), "Kicker"));
	($mol_mem(($.$app_mps_contact.prototype), "Prep_title"));
	($mol_mem(($.$app_mps_contact.prototype), "Item1_num"));
	($mol_mem(($.$app_mps_contact.prototype), "Item1_title"));
	($mol_mem(($.$app_mps_contact.prototype), "Item1_text"));
	($mol_mem(($.$app_mps_contact.prototype), "Item1"));
	($mol_mem(($.$app_mps_contact.prototype), "Item2_num"));
	($mol_mem(($.$app_mps_contact.prototype), "Item2_title"));
	($mol_mem(($.$app_mps_contact.prototype), "Item2_text"));
	($mol_mem(($.$app_mps_contact.prototype), "Item2"));
	($mol_mem(($.$app_mps_contact.prototype), "Item3_num"));
	($mol_mem(($.$app_mps_contact.prototype), "Item3_title"));
	($mol_mem(($.$app_mps_contact.prototype), "Item3_text"));
	($mol_mem(($.$app_mps_contact.prototype), "Item3"));
	($mol_mem(($.$app_mps_contact.prototype), "Grid"));
	($mol_mem(($.$app_mps_contact.prototype), "Call_title"));
	($mol_mem(($.$app_mps_contact.prototype), "Call_text"));
	($mol_mem(($.$app_mps_contact.prototype), "Call_link"));
	($mol_mem(($.$app_mps_contact.prototype), "Call_phone"));
	($mol_mem(($.$app_mps_contact.prototype), "Call_email"));
	($mol_mem(($.$app_mps_contact.prototype), "Call_actions"));
	($mol_mem(($.$app_mps_contact.prototype), "Privacy"));
	($mol_mem(($.$app_mps_contact.prototype), "Consent"));
	($mol_mem(($.$app_mps_contact.prototype), "Legal_note"));
	($mol_mem(($.$app_mps_contact.prototype), "Call"));
	($mol_mem(($.$app_mps_contact.prototype), "Prep_box"));
	($mol_mem(($.$app_mps_contact.prototype), "Prep"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/contact/contact.view.css", "[app_mps_contact] {\n\tflex-direction: column;\n\twidth: 100%;\n}\n\n[app_mps_contact_hero] {\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tpadding: 72px 0 56px;\n}\n\n[app_mps_contact_hero_box],\n[app_mps_contact_prep_box] {\n\twidth: min(1320px, calc(100% - 64px));\n\tmargin: 0 auto;\n\tflex-direction: column;\n}\n\n[app_mps_contact_label],\n[app_mps_contact_kicker] {\n\tfont-size: 17px;\n\tletter-spacing: 0.1em;\n\tfont-weight: 800;\n\tline-height: 1.4;\n\tcolor: #ffd67a;\n\tmargin: 0 0 16px;\n}\n\n[app_mps_contact_kicker] {\n\tcolor: #a17b28;\n}\n\n[app_mps_contact_title] {\n\tmargin: 0 0 18px;\n\tfont-size: clamp(34px, 4.2vw, 56px);\n\tletter-spacing: -0.045em;\n\tline-height: 1.1;\n\tfont-weight: 750;\n\tmax-width: 14em;\n}\n\n[app_mps_contact_lead] {\n\tmax-width: 42rem;\n\tcolor: #d5e2e8;\n\tfont-size: 18px;\n\tline-height: 1.65;\n\tmargin: 0 0 28px;\n}\n\n[app_mps_contact_actions],\n[app_mps_contact_call_actions] {\n\tgap: 12px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_contact_phone],\n[app_mps_contact_email],\n[app_mps_contact_telegram],\n[app_mps_contact_call_phone],\n[app_mps_contact_call_email],\n[app_mps_contact_call_link] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tpadding: 14px 20px;\n\tfont-weight: 800;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n\talign-self: flex-start;\n}\n\n[app_mps_contact_telegram],\n[app_mps_contact_call_link] {\n\tbackground: #f6c858;\n\tcolor: #142630;\n}\n\n[app_mps_contact_phone],\n[app_mps_contact_email],\n[app_mps_contact_call_phone],\n[app_mps_contact_call_email] {\n\tbackground: transparent;\n\tcolor: #ffd67a;\n\tborder: 1px solid rgba(255, 214, 122, 0.45);\n}\n\n/* hover / active — shared in app/mps/mps.view.css */\n\n[app_mps_contact_prep] {\n\tpadding: 72px 0 96px;\n\tbackground: #fff;\n}\n\n[app_mps_contact_prep_title] {\n\tmargin: 0 0 28px;\n\tfont-size: clamp(28px, 3vw, 42px);\n\tletter-spacing: -0.035em;\n\tfont-weight: 750;\n\tcolor: #102635;\n}\n\n[app_mps_contact_grid] {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(3, minmax(0, 1fr));\n\tgap: 16px;\n\tmargin: 0 0 28px;\n}\n\n[app_mps_contact_item1],\n[app_mps_contact_item2],\n[app_mps_contact_item3] {\n\tflex-direction: column;\n\tpadding: 24px;\n\tbackground: #f3f4f1;\n\tborder-top: 3px solid #d4ac50;\n\tgap: 10px;\n}\n\n[app_mps_contact_item1_num],\n[app_mps_contact_item2_num],\n[app_mps_contact_item3_num] {\n\tfont-weight: 800;\n\tcolor: #ae842a;\n}\n\n[app_mps_contact_item1_title],\n[app_mps_contact_item2_title],\n[app_mps_contact_item3_title],\n[app_mps_contact_call_title] {\n\tmargin: 0;\n\tfont-size: 22px;\n\tcolor: #102635;\n}\n\n[app_mps_contact_item1_text],\n[app_mps_contact_item2_text],\n[app_mps_contact_item3_text],\n[app_mps_contact_call_text] {\n\tcolor: #54656a;\n\tfont-size: 15px;\n\tline-height: 1.65;\n}\n\n[app_mps_contact_call] {\n\tflex-direction: column;\n\tgap: 12px;\n\tpadding: 28px;\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tborder-radius: 8px;\n}\n\n[app_mps_contact_call_title] {\n\tcolor: #fff;\n}\n\n[app_mps_contact_call_text] {\n\tcolor: #c9d7dd;\n\tmax-width: 42rem;\n}\n\n[app_mps_contact_legal_note] {\n\tcolor: #9eb4bd;\n\tfont-size: 0.9rem;\n\tline-height: 1.45;\n\tmax-width: 42rem;\n\tflex-wrap: wrap;\n\tgap: 0 0.35rem;\n\talign-items: baseline;\n}\n\n[app_mps_contact_privacy],\n[app_mps_contact_consent] {\n\tcolor: #ffd67a;\n\ttext-decoration: underline;\n\ttext-underline-offset: 2px;\n\tfont-weight: 550;\n}\n\n@media (max-width: 950px) {\n\t[app_mps_contact_grid] {\n\t\tgrid-template-columns: 1fr;\n\t}\n}\n\n@media (max-width: 650px) {\n\t[app_mps_contact_hero_box],\n\t[app_mps_contact_prep_box] {\n\t\twidth: calc(100% - 36px);\n\t}\n\t[app_mps_contact_phone],\n\t[app_mps_contact_email],\n\t[app_mps_contact_telegram],\n\t[app_mps_contact_call_phone],\n\t[app_mps_contact_call_email],\n\t[app_mps_contact_call_link] {\n\t\twidth: 100%;\n\t\tjustify-content: center;\n\t}\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$app_mps_doc) = class $app_mps_doc extends ($.$mol_view) {
		blocks(){
			return [];
		}
		hero_crumb(id){
			return "";
		}
		hero_overline(id){
			return "";
		}
		hero_title(id){
			return "";
		}
		hero_lead(id){
			return "";
		}
		hero_actions(id){
			return [];
		}
		aside_label(id){
			return "";
		}
		aside_title(id){
			return "";
		}
		aside_note(id){
			return "";
		}
		text_overline(id){
			return "";
		}
		text_title(id){
			return "";
		}
		text_paragraphs(id){
			return [];
		}
		cards_overline(id){
			return "";
		}
		cards_title(id){
			return "";
		}
		cards_lead(id){
			return "";
		}
		cards_items(id){
			return [];
		}
		steps_overline(id){
			return "";
		}
		steps_title(id){
			return "";
		}
		steps_items(id){
			return [];
		}
		media_image(id){
			return "";
		}
		media_alt(id){
			return "";
		}
		media_caption(id){
			return "";
		}
		cta_overline(id){
			return "";
		}
		cta_title(id){
			return "";
		}
		cta_text(id){
			return "";
		}
		cta_actions(id){
			return [];
		}
		action_title(id){
			return "";
		}
		action_page(id){
			return "";
		}
		action_uri(id){
			return "";
		}
		card_title(id){
			return "";
		}
		card_text(id){
			return "";
		}
		card_page(id){
			return "";
		}
		card_image(id){
			return "";
		}
		card_more(id){
			return "";
		}
		step_num(id){
			return "";
		}
		step_title(id){
			return "";
		}
		step_text(id){
			return "";
		}
		para_text(id){
			return "";
		}
		page_id(){
			return "";
		}
		sub(){
			return (this.blocks());
		}
		Hero(id){
			const obj = new this.$.$app_mps_doc_hero();
			(obj.crumb) = () => ((this.hero_crumb(id)));
			(obj.overline) = () => ((this.hero_overline(id)));
			(obj.title) = () => ((this.hero_title(id)));
			(obj.lead) = () => ((this.hero_lead(id)));
			(obj.actions) = () => ((this.hero_actions(id)));
			return obj;
		}
		Aside(id){
			const obj = new this.$.$app_mps_doc_aside();
			(obj.label) = () => ((this.aside_label(id)));
			(obj.title) = () => ((this.aside_title(id)));
			(obj.note) = () => ((this.aside_note(id)));
			return obj;
		}
		Text(id){
			const obj = new this.$.$app_mps_doc_text();
			(obj.overline) = () => ((this.text_overline(id)));
			(obj.title) = () => ((this.text_title(id)));
			(obj.paragraphs) = () => ((this.text_paragraphs(id)));
			return obj;
		}
		Cards(id){
			const obj = new this.$.$app_mps_doc_cards();
			(obj.overline) = () => ((this.cards_overline(id)));
			(obj.title) = () => ((this.cards_title(id)));
			(obj.lead) = () => ((this.cards_lead(id)));
			(obj.items) = () => ((this.cards_items(id)));
			return obj;
		}
		Steps(id){
			const obj = new this.$.$app_mps_doc_steps();
			(obj.overline) = () => ((this.steps_overline(id)));
			(obj.title) = () => ((this.steps_title(id)));
			(obj.items) = () => ((this.steps_items(id)));
			return obj;
		}
		Media(id){
			const obj = new this.$.$app_mps_doc_media();
			(obj.image) = () => ((this.media_image(id)));
			(obj.alt) = () => ((this.media_alt(id)));
			(obj.caption) = () => ((this.media_caption(id)));
			return obj;
		}
		Cta(id){
			const obj = new this.$.$app_mps_doc_cta();
			(obj.overline) = () => ((this.cta_overline(id)));
			(obj.title) = () => ((this.cta_title(id)));
			(obj.text) = () => ((this.cta_text(id)));
			(obj.actions) = () => ((this.cta_actions(id)));
			return obj;
		}
		Action(id){
			const obj = new this.$.$app_mps_doc_action();
			(obj.title) = () => ((this.action_title(id)));
			(obj.page) = () => ((this.action_page(id)));
			(obj.href) = () => ((this.action_uri(id)));
			return obj;
		}
		Card(id){
			const obj = new this.$.$app_mps_doc_card();
			(obj.title) = () => ((this.card_title(id)));
			(obj.text) = () => ((this.card_text(id)));
			(obj.page) = () => ((this.card_page(id)));
			(obj.image) = () => ((this.card_image(id)));
			(obj.more) = () => ((this.card_more(id)));
			return obj;
		}
		Step(id){
			const obj = new this.$.$app_mps_doc_step();
			(obj.num) = () => ((this.step_num(id)));
			(obj.title) = () => ((this.step_title(id)));
			(obj.text) = () => ((this.step_text(id)));
			return obj;
		}
		Para(id){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.para_text(id))]);
			return obj;
		}
	};
	($mol_mem_key(($.$app_mps_doc.prototype), "Hero"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Aside"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Text"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Cards"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Steps"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Media"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Cta"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Action"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Card"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Step"));
	($mol_mem_key(($.$app_mps_doc.prototype), "Para"));
	($.$app_mps_doc_action) = class $app_mps_doc_action extends ($.$mol_link) {
		title(){
			return "";
		}
		page(){
			return "";
		}
		href(){
			return "";
		}
	};
	($.$app_mps_doc_hero) = class $app_mps_doc_hero extends ($.$mol_view) {
		Crumb(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.crumb())]);
			return obj;
		}
		Overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.overline())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h1");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.lead())]);
			return obj;
		}
		Actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.actions()));
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Crumb()), 
				(this.Overline()), 
				(this.Title()), 
				(this.Lead()), 
				(this.Actions())
			]);
			return obj;
		}
		crumb(){
			return "";
		}
		overline(){
			return "";
		}
		title(){
			return "";
		}
		lead(){
			return "";
		}
		actions(){
			return [];
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_hero.prototype), "Crumb"));
	($mol_mem(($.$app_mps_doc_hero.prototype), "Overline"));
	($mol_mem(($.$app_mps_doc_hero.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_hero.prototype), "Lead"));
	($mol_mem(($.$app_mps_doc_hero.prototype), "Actions"));
	($mol_mem(($.$app_mps_doc_hero.prototype), "Box"));
	($.$app_mps_doc_aside) = class $app_mps_doc_aside extends ($.$mol_view) {
		Label(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.label())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("strong");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Note(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.note())]);
			return obj;
		}
		Panel(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Label()), 
				(this.Title()), 
				(this.Note())
			]);
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Panel())]);
			return obj;
		}
		label(){
			return "";
		}
		title(){
			return "";
		}
		note(){
			return "";
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_aside.prototype), "Label"));
	($mol_mem(($.$app_mps_doc_aside.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_aside.prototype), "Note"));
	($mol_mem(($.$app_mps_doc_aside.prototype), "Panel"));
	($mol_mem(($.$app_mps_doc_aside.prototype), "Box"));
	($.$app_mps_doc_text) = class $app_mps_doc_text extends ($.$mol_view) {
		Overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.overline())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Paras(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.paragraphs()));
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Overline()), 
				(this.Title()), 
				(this.Paras())
			]);
			return obj;
		}
		overline(){
			return "";
		}
		title(){
			return "";
		}
		paragraphs(){
			return [];
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_text.prototype), "Overline"));
	($mol_mem(($.$app_mps_doc_text.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_text.prototype), "Paras"));
	($mol_mem(($.$app_mps_doc_text.prototype), "Box"));
	($.$app_mps_doc_cards) = class $app_mps_doc_cards extends ($.$mol_view) {
		Overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.overline())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Lead(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.lead())]);
			return obj;
		}
		Grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.items()));
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Overline()), 
				(this.Title()), 
				(this.Lead()), 
				(this.Grid())
			]);
			return obj;
		}
		overline(){
			return "";
		}
		title(){
			return "";
		}
		lead(){
			return "";
		}
		items(){
			return [];
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_cards.prototype), "Overline"));
	($mol_mem(($.$app_mps_doc_cards.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_cards.prototype), "Lead"));
	($mol_mem(($.$app_mps_doc_cards.prototype), "Grid"));
	($mol_mem(($.$app_mps_doc_cards.prototype), "Box"));
	($.$app_mps_doc_card) = class $app_mps_doc_card extends ($.$mol_link) {
		image_uri(){
			return "";
		}
		Image(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ((this.image_uri()));
			(obj.title) = () => ((this.title()));
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.text())]);
			return obj;
		}
		More(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.more())]);
			return obj;
		}
		Body(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Title()), 
				(this.Text()), 
				(this.More())
			]);
			return obj;
		}
		title(){
			return "";
		}
		text(){
			return "";
		}
		page(){
			return "";
		}
		image(){
			return "";
		}
		more(){
			return "";
		}
		sub(){
			return [(this.Image()), (this.Body())];
		}
	};
	($mol_mem(($.$app_mps_doc_card.prototype), "Image"));
	($mol_mem(($.$app_mps_doc_card.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_card.prototype), "Text"));
	($mol_mem(($.$app_mps_doc_card.prototype), "More"));
	($mol_mem(($.$app_mps_doc_card.prototype), "Body"));
	($.$app_mps_doc_steps) = class $app_mps_doc_steps extends ($.$mol_view) {
		Overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.overline())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Grid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.items()));
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Overline()), 
				(this.Title()), 
				(this.Grid())
			]);
			return obj;
		}
		overline(){
			return "";
		}
		title(){
			return "";
		}
		items(){
			return [];
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_steps.prototype), "Overline"));
	($mol_mem(($.$app_mps_doc_steps.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_steps.prototype), "Grid"));
	($mol_mem(($.$app_mps_doc_steps.prototype), "Box"));
	($.$app_mps_doc_step) = class $app_mps_doc_step extends ($.$mol_view) {
		Num(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.num())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h3");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.text())]);
			return obj;
		}
		num(){
			return "";
		}
		title(){
			return "";
		}
		text(){
			return "";
		}
		sub(){
			return [
				(this.Num()), 
				(this.Title()), 
				(this.Text())
			];
		}
	};
	($mol_mem(($.$app_mps_doc_step.prototype), "Num"));
	($mol_mem(($.$app_mps_doc_step.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_step.prototype), "Text"));
	($.$app_mps_doc_media) = class $app_mps_doc_media extends ($.$mol_view) {
		image_uri(){
			return "";
		}
		Image(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ((this.image_uri()));
			(obj.title) = () => ((this.alt()));
			return obj;
		}
		Caption(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.caption())]);
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Image()), (this.Caption())]);
			return obj;
		}
		image(){
			return "";
		}
		alt(){
			return "";
		}
		caption(){
			return "";
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_media.prototype), "Image"));
	($mol_mem(($.$app_mps_doc_media.prototype), "Caption"));
	($mol_mem(($.$app_mps_doc_media.prototype), "Box"));
	($.$app_mps_doc_cta) = class $app_mps_doc_cta extends ($.$mol_view) {
		Overline(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.overline())]);
			return obj;
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h2");
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		Text(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.text())]);
			return obj;
		}
		Actions(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.actions()));
			return obj;
		}
		Box(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([
				(this.Overline()), 
				(this.Title()), 
				(this.Text()), 
				(this.Actions())
			]);
			return obj;
		}
		overline(){
			return "";
		}
		title(){
			return "";
		}
		text(){
			return "";
		}
		actions(){
			return [];
		}
		sub(){
			return [(this.Box())];
		}
	};
	($mol_mem(($.$app_mps_doc_cta.prototype), "Overline"));
	($mol_mem(($.$app_mps_doc_cta.prototype), "Title"));
	($mol_mem(($.$app_mps_doc_cta.prototype), "Text"));
	($mol_mem(($.$app_mps_doc_cta.prototype), "Actions"));
	($mol_mem(($.$app_mps_doc_cta.prototype), "Box"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $app_mps_doc extends $.$app_mps_doc {
            page() {
                return $app_mps_content[this.page_id()];
            }
            blocks() {
                const page = this.page();
                if (!page)
                    return [];
                return page.blocks.map((block, index) => {
                    const id = String(index);
                    switch (block.kind) {
                        case 'hero': return this.Hero(id);
                        case 'aside': return this.Aside(id);
                        case 'text': return this.Text(id);
                        case 'cards': return this.Cards(id);
                        case 'steps': return this.Steps(id);
                        case 'media': return this.Media(id);
                        case 'cta': return this.Cta(id);
                    }
                });
            }
            block(id) {
                return this.page().blocks[Number(id)];
            }
            hero_crumb(id) {
                const block = this.block(id);
                return block.kind === 'hero' ? (block.crumb ?? '') : '';
            }
            hero_overline(id) {
                const block = this.block(id);
                return block.kind === 'hero' ? (block.overline ?? '') : '';
            }
            hero_title(id) {
                const block = this.block(id);
                return block.kind === 'hero' ? block.title : '';
            }
            hero_lead(id) {
                const block = this.block(id);
                return block.kind === 'hero' ? block.lead : '';
            }
            hero_actions(id) {
                const block = this.block(id);
                if (block.kind !== 'hero')
                    return [];
                return (block.actions ?? []).map((_, index) => this.Action(`${id}:${index}`));
            }
            aside_label(id) {
                const block = this.block(id);
                return block.kind === 'aside' ? block.label : '';
            }
            aside_title(id) {
                const block = this.block(id);
                return block.kind === 'aside' ? block.title : '';
            }
            aside_note(id) {
                const block = this.block(id);
                return block.kind === 'aside' ? block.note : '';
            }
            text_overline(id) {
                const block = this.block(id);
                return block.kind === 'text' ? (block.overline ?? '') : '';
            }
            text_title(id) {
                const block = this.block(id);
                return block.kind === 'text' ? (block.title ?? '') : '';
            }
            text_paragraphs(id) {
                const block = this.block(id);
                if (block.kind !== 'text')
                    return [];
                return block.paragraphs.map((_, index) => this.Para(`${id}:${index}`));
            }
            para_text(id) {
                const [block_id, index] = id.split(':');
                const block = this.block(block_id);
                if (block.kind !== 'text')
                    return '';
                return block.paragraphs[Number(index)] ?? '';
            }
            cards_overline(id) {
                const block = this.block(id);
                return block.kind === 'cards' ? (block.overline ?? '') : '';
            }
            cards_title(id) {
                const block = this.block(id);
                return block.kind === 'cards' ? (block.title ?? '') : '';
            }
            cards_lead(id) {
                const block = this.block(id);
                return block.kind === 'cards' ? (block.lead ?? '') : '';
            }
            cards_items(id) {
                const block = this.block(id);
                if (block.kind !== 'cards')
                    return [];
                return block.items.map((_, index) => this.Card(`${id}:${index}`));
            }
            card(id) {
                const [block_id, index] = id.split(':');
                const block = this.block(block_id);
                if (block.kind !== 'cards')
                    return null;
                return block.items[Number(index)] ?? null;
            }
            card_title(id) {
                return this.card(id)?.title ?? '';
            }
            card_text(id) {
                return this.card(id)?.text ?? '';
            }
            card_page(id) {
                return this.card(id)?.page ?? '';
            }
            card_image(id) {
                return this.card(id)?.image ?? '';
            }
            card_more(id) {
                return this.card(id)?.more ?? '';
            }
            steps_overline(id) {
                const block = this.block(id);
                return block.kind === 'steps' ? (block.overline ?? '') : '';
            }
            steps_title(id) {
                const block = this.block(id);
                return block.kind === 'steps' ? (block.title ?? '') : '';
            }
            steps_items(id) {
                const block = this.block(id);
                if (block.kind !== 'steps')
                    return [];
                return block.items.map((_, index) => this.Step(`${id}:${index}`));
            }
            step(id) {
                const [block_id, index] = id.split(':');
                const block = this.block(block_id);
                if (block.kind !== 'steps')
                    return null;
                return block.items[Number(index)] ?? null;
            }
            step_num(id) {
                return this.step(id)?.num ?? '';
            }
            step_title(id) {
                return this.step(id)?.title ?? '';
            }
            step_text(id) {
                return this.step(id)?.text ?? '';
            }
            media_image(id) {
                const block = this.block(id);
                return block.kind === 'media' ? block.image : '';
            }
            media_alt(id) {
                const block = this.block(id);
                return block.kind === 'media' ? block.alt : '';
            }
            media_caption(id) {
                const block = this.block(id);
                return block.kind === 'media' ? (block.caption ?? '') : '';
            }
            cta_overline(id) {
                const block = this.block(id);
                return block.kind === 'cta' ? (block.overline ?? '') : '';
            }
            cta_title(id) {
                const block = this.block(id);
                return block.kind === 'cta' ? block.title : '';
            }
            cta_text(id) {
                const block = this.block(id);
                return block.kind === 'cta' ? block.text : '';
            }
            cta_actions(id) {
                const block = this.block(id);
                if (block.kind !== 'cta')
                    return [];
                return (block.actions ?? []).map((_, index) => this.Action(`${id}:${index}`));
            }
            action(id) {
                const [block_id, index] = id.split(':');
                const block = this.block(block_id);
                if (block.kind !== 'hero' && block.kind !== 'cta')
                    return null;
                return (block.actions ?? [])[Number(index)] ?? null;
            }
            action_title(id) {
                return this.action(id)?.title ?? '';
            }
            action_page(id) {
                return this.action(id)?.page ?? '';
            }
            action_uri(id) {
                return this.action(id)?.uri ?? '';
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps_doc.prototype, "page", null);
        __decorate([
            $mol_mem
        ], $app_mps_doc.prototype, "blocks", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "block", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "hero_crumb", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "hero_overline", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "hero_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "hero_lead", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "hero_actions", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "aside_label", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "aside_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "aside_note", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "text_overline", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "text_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "text_paragraphs", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "para_text", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cards_overline", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cards_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cards_lead", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cards_items", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "card", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "card_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "card_text", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "card_page", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "card_image", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "card_more", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "steps_overline", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "steps_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "steps_items", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "step", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "step_num", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "step_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "step_text", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "media_image", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "media_alt", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "media_caption", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cta_overline", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cta_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cta_text", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "cta_actions", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "action", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "action_title", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "action_page", null);
        __decorate([
            $mol_mem_key
        ], $app_mps_doc.prototype, "action_uri", null);
        $$.$app_mps_doc = $app_mps_doc;
        class $app_mps_doc_action extends $.$app_mps_doc_action {
            arg() {
                const page = this.page();
                return page ? { page } : {};
            }
            uri() {
                const href = this.href();
                if (href)
                    return href;
                if (this.page())
                    return super.uri();
                return '#';
            }
            uri_toggle() {
                return this.uri();
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps_doc_action.prototype, "arg", null);
        __decorate([
            $mol_mem
        ], $app_mps_doc_action.prototype, "uri", null);
        __decorate([
            $mol_mem
        ], $app_mps_doc_action.prototype, "uri_toggle", null);
        $$.$app_mps_doc_action = $app_mps_doc_action;
        class $app_mps_doc_card extends $.$app_mps_doc_card {
            arg() {
                const page = this.page();
                return page ? { page } : {};
            }
            image_uri() {
                const image = this.image();
                return image ? `./app/mps/assets/${image}` : '';
            }
            uri() {
                if (this.page())
                    return super.uri();
                return '#';
            }
            uri_toggle() {
                return this.uri();
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps_doc_card.prototype, "arg", null);
        __decorate([
            $mol_mem
        ], $app_mps_doc_card.prototype, "image_uri", null);
        __decorate([
            $mol_mem
        ], $app_mps_doc_card.prototype, "uri", null);
        __decorate([
            $mol_mem
        ], $app_mps_doc_card.prototype, "uri_toggle", null);
        $$.$app_mps_doc_card = $app_mps_doc_card;
        class $app_mps_doc_media extends $.$app_mps_doc_media {
            image_uri() {
                const image = this.image();
                return image ? `./app/mps/assets/${image}` : '';
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps_doc_media.prototype, "image_uri", null);
        $$.$app_mps_doc_media = $app_mps_doc_media;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/doc/doc.view.css", "[app_mps_doc] {\n\tflex-direction: column;\n\twidth: 100%;\n}\n\n[app_mps_doc_hero],\n[app_mps_doc_aside],\n[app_mps_doc_text],\n[app_mps_doc_cards],\n[app_mps_doc_steps],\n[app_mps_doc_media],\n[app_mps_doc_cta] {\n\tflex-direction: column;\n\twidth: 100%;\n}\n\n[app_mps_doc_hero] {\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tpadding: 64px 0 56px;\n}\n\n[app_mps_doc_cta] {\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tpadding: 64px 0;\n}\n\n[app_mps_doc_aside],\n[app_mps_doc_text],\n[app_mps_doc_cards],\n[app_mps_doc_steps],\n[app_mps_doc_media] {\n\tpadding: 56px 0;\n\tbackground: #fff;\n}\n\n[app_mps_doc_cards]:nth-of-type(even),\n[app_mps_doc_steps]:nth-of-type(even),\n[app_mps_doc_text]:nth-of-type(even),\n[app_mps_doc_media]:nth-of-type(even) {\n\tbackground: #f3f4f1;\n}\n\n[app_mps_doc_hero_box],\n[app_mps_doc_aside_box],\n[app_mps_doc_text_box],\n[app_mps_doc_cards_box],\n[app_mps_doc_steps_box],\n[app_mps_doc_media_box],\n[app_mps_doc_cta_box] {\n\twidth: min(1320px, calc(100% - 64px));\n\tmargin: 0 auto;\n\tflex-direction: column;\n\tgap: 0;\n}\n\n[app_mps_doc_hero_crumb],\n[app_mps_doc_hero_overline],\n[app_mps_doc_text_overline],\n[app_mps_doc_cards_overline],\n[app_mps_doc_steps_overline],\n[app_mps_doc_cta_overline],\n[app_mps_doc_aside_label] {\n\tfont-size: 17px;\n\tletter-spacing: 0.1em;\n\tfont-weight: 800;\n\tline-height: 1.4;\n\tcolor: #ffd67a;\n\tmargin: 0 0 14px;\n}\n\n[app_mps_doc_text_overline],\n[app_mps_doc_cards_overline],\n[app_mps_doc_steps_overline],\n[app_mps_doc_aside_label] {\n\tcolor: #a17b28;\n}\n\n[app_mps_doc_hero_crumb]:empty,\n[app_mps_doc_hero_overline]:empty,\n[app_mps_doc_text_overline]:empty,\n[app_mps_doc_text_title]:empty,\n[app_mps_doc_cards_overline]:empty,\n[app_mps_doc_cards_title]:empty,\n[app_mps_doc_cards_lead]:empty,\n[app_mps_doc_steps_overline]:empty,\n[app_mps_doc_steps_title]:empty,\n[app_mps_doc_cta_overline]:empty,\n[app_mps_doc_media_caption]:empty,\n[app_mps_doc_card_more]:empty,\n[app_mps_doc_card_image][src=\"\"] {\n\tdisplay: none;\n}\n\n[app_mps_doc_hero_title],\n[app_mps_doc_cta_title] {\n\tmargin: 0 0 18px;\n\tfont-size: clamp(32px, 4vw, 52px);\n\tletter-spacing: -0.04em;\n\tline-height: 1.12;\n\tfont-weight: 750;\n\tmax-width: 18em;\n\tcolor: #fff;\n}\n\n[app_mps_doc_text_title],\n[app_mps_doc_cards_title],\n[app_mps_doc_steps_title] {\n\tmargin: 0 0 16px;\n\tfont-size: clamp(28px, 3vw, 40px);\n\tletter-spacing: -0.02em;\n\tline-height: 1.25;\n\tfont-weight: 750;\n\tcolor: #102635;\n\tmax-width: 18em;\n}\n\n[app_mps_doc_hero_lead],\n[app_mps_doc_cta_text] {\n\tmax-width: 46rem;\n\tcolor: #d5e2e8;\n\tfont-size: 18px;\n\tline-height: 1.65;\n\tmargin: 0 0 28px;\n}\n\n[app_mps_doc_cards_lead],\n[app_mps_doc_text_paras] > *,\n[app_mps_doc_card_text],\n[app_mps_doc_step_text],\n[app_mps_doc_aside_note],\n[app_mps_doc_media_caption] {\n\tcolor: #54656a;\n\tfont-size: 16px;\n\tline-height: 1.65;\n}\n\n[app_mps_doc_text_paras] {\n\tflex-direction: column;\n\tgap: 14px;\n\tmax-width: 48rem;\n}\n\n[app_mps_doc_hero_actions],\n[app_mps_doc_cta_actions] {\n\tgap: 12px;\n\tflex-wrap: wrap;\n}\n\n[app_mps_doc_action] {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tpadding: 14px 20px;\n\tbackground: #f6c858;\n\tcolor: #142630;\n\tfont-weight: 800;\n\ttext-decoration: none;\n\tborder-radius: 5px;\n}\n\n[app_mps_doc_action]:nth-child(n+2) {\n\tbackground: transparent;\n\tborder: 1px solid #ffffff8c;\n\tcolor: #fff;\n}\n\n[app_mps_doc_cta] [app_mps_doc_action]:nth-child(n+2) {\n\tborder-color: #ffffff8c;\n\tcolor: #fff;\n}\n\n[app_mps_doc_cards_grid],\n[app_mps_doc_steps_grid] {\n\tdisplay: grid;\n\tgrid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n\tgap: 16px;\n\tmargin-top: 24px;\n}\n\n[app_mps_doc_card] {\n\tflex-direction: column;\n\tbackground: #fff;\n\tborder-radius: 8px;\n\toverflow: hidden;\n\ttext-decoration: none;\n\tcolor: #102635;\n\tbox-shadow: 0 1px 0 #10263512;\n}\n\n[app_mps_doc_card_image] {\n\tdisplay: block;\n\twidth: 100%;\n\theight: 180px;\n\tobject-fit: cover;\n}\n\n[app_mps_doc_card_body] {\n\tflex-direction: column;\n\tpadding: 18px;\n\tgap: 8px;\n}\n\n[app_mps_doc_card_title],\n[app_mps_doc_step_title] {\n\tmargin: 0;\n\tfont-size: 18px;\n\tletter-spacing: -0.02em;\n}\n\n[app_mps_doc_card_more] {\n\tcolor: #ae842a;\n\tfont-weight: 800;\n\tfont-size: 13px;\n\tmargin-top: 4px;\n}\n\n[app_mps_doc_step] {\n\tflex-direction: column;\n\tpadding: 24px;\n\tbackground: #fff;\n\tborder-top: 3px solid #d4ac50;\n\tgap: 10px;\n}\n\n[app_mps_doc_step_num] {\n\tfont-weight: 800;\n\tcolor: #ae842a;\n}\n\n[app_mps_doc_aside_panel] {\n\tflex-direction: column;\n\tgap: 12px;\n\tpadding: 28px;\n\tbackground: #0d2735;\n\tcolor: #fff;\n\tborder-radius: 8px;\n\tmax-width: 40rem;\n}\n\n[app_mps_doc_aside_title] {\n\tfont-size: 24px;\n\tline-height: 1.3;\n}\n\n[app_mps_doc_aside_note] {\n\tcolor: #c9d7dd;\n}\n\n[app_mps_doc_media_image] {\n\tdisplay: block;\n\twidth: 100%;\n\tmax-height: 420px;\n\tobject-fit: cover;\n\tborder-radius: 8px;\n}\n\n[app_mps_doc_media_caption] {\n\tmargin-top: 12px;\n\tfont-weight: 700;\n\tcolor: #102635;\n}\n\n@media (max-width: 650px) {\n\t[app_mps_doc_hero_box],\n\t[app_mps_doc_aside_box],\n\t[app_mps_doc_text_box],\n\t[app_mps_doc_cards_box],\n\t[app_mps_doc_steps_box],\n\t[app_mps_doc_media_box],\n\t[app_mps_doc_cta_box] {\n\t\twidth: calc(100% - 36px);\n\t}\n\t[app_mps_doc_hero_actions],\n\t[app_mps_doc_cta_actions] {\n\t\tflex-direction: column;\n\t}\n\t[app_mps_doc_action] {\n\t\twidth: 100%;\n\t\tjustify-content: center;\n\t}\n}\n");
})($ || ($ = {}));

;
	($.$app_mps) = class $app_mps extends ($.$mol_view) {
		Theme(){
			const obj = new this.$.$mol_theme_auto();
			return obj;
		}
		page(){
			return "";
		}
		contact(){
			return "rotan";
		}
		Nav(){
			const obj = new this.$.$app_mps_nav();
			(obj.page) = () => ((this.page()));
			(obj.contact) = () => ((this.contact()));
			return obj;
		}
		body(){
			return [];
		}
		Screen(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.body()));
			return obj;
		}
		Foot(){
			const obj = new this.$.$app_mps_foot();
			(obj.contact) = () => ((this.contact()));
			return obj;
		}
		plugins(){
			return [(this.Theme())];
		}
		sub(){
			return [
				(this.Nav()), 
				(this.Screen()), 
				(this.Foot())
			];
		}
		Home(){
			const obj = new this.$.$app_mps_home();
			return obj;
		}
		Directions(){
			const obj = new this.$.$app_mps_directions();
			return obj;
		}
		Consortium(){
			const obj = new this.$.$app_mps_consortium();
			return obj;
		}
		Contact(){
			const obj = new this.$.$app_mps_contact();
			return obj;
		}
		Doc(){
			const obj = new this.$.$app_mps_doc();
			(obj.page_id) = () => ((this.page()));
			return obj;
		}
	};
	($mol_mem(($.$app_mps.prototype), "Theme"));
	($mol_mem(($.$app_mps.prototype), "Nav"));
	($mol_mem(($.$app_mps.prototype), "Screen"));
	($mol_mem(($.$app_mps.prototype), "Foot"));
	($mol_mem(($.$app_mps.prototype), "Home"));
	($mol_mem(($.$app_mps.prototype), "Directions"));
	($mol_mem(($.$app_mps.prototype), "Consortium"));
	($mol_mem(($.$app_mps.prototype), "Contact"));
	($mol_mem(($.$app_mps.prototype), "Doc"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $app_mps extends $.$app_mps {
            page() {
                return this.$.$mol_state_arg.value('page') ?? 'home';
            }
            contact() {
                const special = [
                    'scanning',
                    'concrete',
                    'demolition',
                    'fast-buildings',
                ];
                if (special.includes(this.page()))
                    return 'korobeinikov';
                const doc = $app_mps_content[this.page()];
                return doc?.contact ?? 'rotan';
            }
            body() {
                switch (this.page()) {
                    case 'home': return [this.Home()];
                    case 'directions': return [this.Directions()];
                    case 'consortium': return [this.Consortium()];
                    case 'contact': return [this.Contact()];
                    default:
                        if ($app_mps_content[this.page()])
                            return [this.Doc()];
                        return [this.Home()];
                }
            }
            auto() {
                if (this.$.$mol_state_arg.value('page') == null) {
                    this.$.$mol_state_arg.value('page', 'home');
                }
                return super.auto();
            }
        }
        __decorate([
            $mol_mem
        ], $app_mps.prototype, "page", null);
        __decorate([
            $mol_mem
        ], $app_mps.prototype, "contact", null);
        __decorate([
            $mol_mem
        ], $app_mps.prototype, "body", null);
        $$.$app_mps = $app_mps;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("app/mps/mps.view.css", "/* Shared CTA press states — whole site\n   Beat [mol_link]:hover background-color via higher specificity + background-color. */\n\n[app_mps_nav_cta][mol_link]:hover,\n[app_mps_nav_cta][mol_link]:focus-visible,\n[app_mps_nav_cta][mol_link]:active,\n[app_mps_home_discuss][mol_link]:hover,\n[app_mps_home_discuss][mol_link]:focus-visible,\n[app_mps_home_discuss][mol_link]:active,\n[app_mps_home_final_discuss][mol_link]:hover,\n[app_mps_home_final_discuss][mol_link]:focus-visible,\n[app_mps_home_final_discuss][mol_link]:active,\n[app_mps_directions_discuss][mol_link]:hover,\n[app_mps_directions_discuss][mol_link]:focus-visible,\n[app_mps_directions_discuss][mol_link]:active,\n[app_mps_directions_bridge_discuss][mol_link]:hover,\n[app_mps_directions_bridge_discuss][mol_link]:focus-visible,\n[app_mps_directions_bridge_discuss][mol_link]:active,\n[app_mps_consortium_manifest_jump][mol_link]:hover,\n[app_mps_consortium_manifest_jump][mol_link]:focus-visible,\n[app_mps_consortium_manifest_jump][mol_link]:active,\n[app_mps_consortium_manifest_join][mol_link]:hover,\n[app_mps_consortium_manifest_join][mol_link]:focus-visible,\n[app_mps_consortium_manifest_join][mol_link]:active,\n[app_mps_consortium_next_join][mol_link]:hover,\n[app_mps_consortium_next_join][mol_link]:focus-visible,\n[app_mps_consortium_next_join][mol_link]:active,\n[app_mps_consortium_end_join][mol_link]:hover,\n[app_mps_consortium_end_join][mol_link]:focus-visible,\n[app_mps_consortium_end_join][mol_link]:active,\n[app_mps_doc_action][mol_link]:hover,\n[app_mps_doc_action][mol_link]:focus-visible,\n[app_mps_doc_action][mol_link]:active,\n[app_mps_contact_telegram][mol_link]:hover,\n[app_mps_contact_telegram][mol_link]:focus-visible,\n[app_mps_contact_telegram][mol_link]:active,\n[app_mps_contact_call_link][mol_link]:hover,\n[app_mps_contact_call_link][mol_link]:focus-visible,\n[app_mps_contact_call_link][mol_link]:active {\n\tbackground: #142630 !important;\n\tbackground-color: #142630 !important;\n\tcolor: #f6c858 !important;\n\tborder: 1px solid #f6c858 !important;\n\tfilter: none !important;\n}\n\n[app_mps_doc_action][mol_link]:nth-child(n+2):hover,\n[app_mps_doc_action][mol_link]:nth-child(n+2):focus-visible,\n[app_mps_home_join][mol_link]:hover,\n[app_mps_home_join][mol_link]:focus-visible,\n[app_mps_directions_telegram][mol_link]:hover,\n[app_mps_directions_telegram][mol_link]:focus-visible,\n[app_mps_directions_bridge_cons][mol_link]:hover,\n[app_mps_directions_bridge_cons][mol_link]:focus-visible,\n[app_mps_consortium_benefits_jump][mol_link]:hover,\n[app_mps_consortium_benefits_jump][mol_link]:focus-visible,\n[app_mps_consortium_next_partners][mol_link]:hover,\n[app_mps_consortium_next_partners][mol_link]:focus-visible,\n[app_mps_contact_phone][mol_link]:hover,\n[app_mps_contact_phone][mol_link]:focus-visible,\n[app_mps_contact_email][mol_link]:hover,\n[app_mps_contact_email][mol_link]:focus-visible,\n[app_mps_contact_call_phone][mol_link]:hover,\n[app_mps_contact_call_phone][mol_link]:focus-visible,\n[app_mps_contact_call_email][mol_link]:hover,\n[app_mps_contact_call_email][mol_link]:focus-visible,\n[app_mps_foot_phone][mol_link]:hover,\n[app_mps_foot_phone][mol_link]:focus-visible,\n[app_mps_foot_email][mol_link]:hover,\n[app_mps_foot_email][mol_link]:focus-visible,\n[app_mps_foot_contact][mol_link]:hover,\n[app_mps_foot_contact][mol_link]:focus-visible,\n[app_mps_foot_privacy][mol_link]:hover,\n[app_mps_foot_privacy][mol_link]:focus-visible,\n[app_mps_foot_cookies][mol_link]:hover,\n[app_mps_foot_cookies][mol_link]:focus-visible,\n[app_mps_foot_consent][mol_link]:hover,\n[app_mps_foot_consent][mol_link]:focus-visible {\n\tbackground: rgba(255, 214, 122, 0.14) !important;\n\tbackground-color: rgba(255, 214, 122, 0.14) !important;\n\tcolor: #ffd67a !important;\n\tborder-color: rgba(255, 214, 122, 0.45) !important;\n\tfilter: none !important;\n}\n\n[app_mps_doc_action][mol_link]:nth-child(n+2):active,\n[app_mps_home_join][mol_link]:active,\n[app_mps_directions_telegram][mol_link]:active,\n[app_mps_directions_bridge_cons][mol_link]:active,\n[app_mps_consortium_benefits_jump][mol_link]:active,\n[app_mps_consortium_next_partners][mol_link]:active,\n[app_mps_contact_phone][mol_link]:active,\n[app_mps_contact_email][mol_link]:active,\n[app_mps_contact_call_phone][mol_link]:active,\n[app_mps_contact_call_email][mol_link]:active,\n[app_mps_foot_phone][mol_link]:active,\n[app_mps_foot_email][mol_link]:active,\n[app_mps_foot_contact][mol_link]:active {\n\tbackground: #ffd67a !important;\n\tbackground-color: #ffd67a !important;\n\tcolor: #142630 !important;\n\tborder-color: #ffd67a !important;\n\tfilter: none !important;\n}\n");
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_define($app_mps, {
        flex: {
            direction: 'column',
        },
        minHeight: '100%',
        background: {
            color: '#f7f7f4',
        },
        color: '#102635',
        font: {
            family: '"Segoe UI", "Candara", "Gill Sans", "Trebuchet MS", sans-serif',
        },
        Screen: {
            flex: {
                direction: 'column',
                grow: 1,
                shrink: 0,
                basis: 'auto',
            },
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$app_mps_content = {
        join: {
            id: 'join',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Знакомство',
                    overline: 'ЗНАКОМСТВО С МОСПРОМСТРОЕМ',
                    title: 'Сначала поговорим о вашей задаче',
                    lead: 'Не предлагаем заполнять длинную анкету или сразу вступать в объединение. Расскажите, чем занимается ваша компания и что вы хотите развивать. Найдём, в чём можем быть полезны друг другу.',
                    actions: [
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                        { title: 'О консорциуме', page: 'consortium' },
                    ],
                },
                {
                    kind: 'steps',
                    overline: 'ПЕРВАЯ ВСТРЕЧА',
                    title: 'Три вопроса вместо большой анкеты',
                    items: [
                        { num: '01', title: 'Чем вы сильны?', text: 'Ваша специализация, опыт, команда, производство или уникальная технология.' },
                        { num: '02', title: 'Что хотите решить?', text: 'Заказы, рост компании, сложная задача, развитие производства или новый проект.' },
                        { num: '03', title: 'Что можем создать вместе?', text: 'Обсудим общий интерес и возможный формат сотрудничества.' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ПОДГОТОВКА',
                    title: 'Для начала достаточно короткого представления',
                    paragraphs: [
                        'Название компании, регион, виды работ и контакт руководителя. Если есть сайт, фотографии объектов или перечень возможностей — отлично, их можно показать позднее.',
                        'На первом разговоре не нужны подробные финансовые отчёты, документы по всем объектам или обязательство участвовать в проекте.',
                        'Первое знакомство — без обязательств. Сначала обсуждаем интересы, компетенции и конкретные задачи. Формат участия и условия согласовываются только при совпадении интересов.',
                    ],
                },
                {
                    kind: 'cta',
                    overline: 'СВЯЗАТЬСЯ',
                    title: 'Начнём с личного разговора',
                    text: 'Напишите в Telegram — кратко представьте компанию и задачу. Подскажем, какие данные полезны для следующего шага.',
                    actions: [
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                        { title: 'Условия партнёрства', page: 'partners' },
                    ],
                },
            ],
        },
        construction: {
            id: 'construction',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'КОНСОРЦИУМ «МОСПРОМСТРОЙ»',
                    title: 'Строительство для жизни, бизнеса и производства',
                    lead: 'От загородного дома до промышленного комплекса — выберите тип объекта. Консорциум объединяет профильные компетенции под задачу заказчика.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Все направления', page: 'directions' },
                    ],
                },
                {
                    kind: 'cards',
                    title: 'Четыре направления строительства',
                    items: [
                        { title: 'Быстровозводимые здания', text: 'Металлокаркас, склады, ангары, производственные и коммерческие корпуса.', page: 'fast-buildings', image: 'fast-finished-hangar.webp', more: 'Подробнее →' },
                        { title: 'Дом твоей мечты', text: 'Индивидуальные дома, коттеджи и загородные резиденции.', page: 'dream-home', image: 'home-river.webp', more: 'Подробнее →' },
                        { title: 'Промышленное строительство и генподряд', text: 'Цеха, производственные корпуса, склады и логистические комплексы.', page: 'industrial', image: 'industrial-logistics-new.webp', more: 'Подробнее →' },
                        { title: 'Коммерческое строительство', text: 'Гостиницы, кафе, рестораны, магазины, банные и СПА-комплексы.', page: 'commercial', image: 'commercial-cover-office-russia-flag.webp', more: 'Подробнее →' },
                    ],
                },
                {
                    kind: 'text',
                    title: 'Связанные направления',
                    paragraphs: [
                        'Демонтаж и подготовка площадок, изготовление и поставка бетона, 3D-сканирование, архитектурные макеты и дизайн помещений — подключаем по задаче объекта.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Обсудим вашу задачу',
                    text: 'Расскажите о назначении объекта, площадке, требуемой площади и ожидаемых сроках. Уточним состав работ и профильную команду.',
                    actions: [{ title: 'Перейти к обсуждению проекта', page: 'contact' }],
                },
            ],
        },
        'dream-home': {
            id: 'dream-home',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления / Строительство',
                    overline: 'ДОМ ТВОЕЙ МЕЧТЫ',
                    title: 'Дом, в котором хочется жить',
                    lead: 'Проектирование и строительство индивидуальных домов. Сначала — образ жизни и архитектура; затем — инженерия, стоимость и понятная последовательность решений.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'СОВРЕМЕННАЯ АРХИТЕКТУРА',
                    title: 'Дом начинается с образа жизни',
                    lead: 'Не типовой выбор из каталога, а продуманный дом под задачи семьи, участка, климата и бюджета.',
                    items: [
                        { title: 'Дом у воды', text: 'Концепт‑визуализация: ориентация на ландшафт, виды и связь дома с участком.', image: 'home-river.webp' },
                        { title: 'Зимний свет', text: 'Концепт‑визуализация: остекление и архитектура для круглогодичного проживания.', image: 'home-winter-light.webp' },
                        { title: 'Современная резиденция', text: 'Концепт‑визуализация: пространство для семьи, приватность и индивидуальный характер.', image: '15_home_panoramic_evening.webp' },
                        { title: 'Резиденция с внутренним двором', text: 'Концепт‑визуализация: приватное пространство, сад и защищённые зоны отдыха.', image: '14_home_courtyard_residence.webp' },
                        { title: 'Архив решений', text: 'Концепт‑визуализации индивидуальных домов и планировочных подходов.', image: 'house-archive-01.webp' },
                        { title: 'Детали образа', text: 'Концепт‑визуализация: фасады, террасы и работа с окружением участка.', image: 'house-archive-02.webp' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ЧТО ОБСУЖДАЕМ',
                    title: 'Архитектура, которую можно реализовать',
                    paragraphs: [
                        'Индивидуальное проектирование начинается с участка, состава семьи, инженерных ограничений и согласованного бюджета.',
                        'Планировка для жизни: семья, дети, работа из дома, хранение, приватность и общие зоны.',
                        'Свет и пространство: ориентация дома, панорамные окна, террасы и сезонный комфорт.',
                        'Конструкции и инженерия: фундамент, утепление, отопление, вентиляция и эксплуатационные расходы.',
                    ],
                },
                {
                    kind: 'steps',
                    overline: 'ПУТЬ ПРОЕКТА',
                    title: 'От разговора о мечте к техническому заданию',
                    items: [
                        { num: '01', title: 'Участок и задачи', text: 'Регион, размеры участка, состав семьи и образ жизни.' },
                        { num: '02', title: 'Концепция и параметры', text: 'Планировочные решения, материалы, конструктив и бюджетный ориентир.' },
                        { num: '03', title: 'Проектирование и строительство', text: 'Состав этапов и исполнителей согласовывается после исходных данных.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Расскажите о доме вашей мечты',
                    text: 'Опишите объект или задачу. Уточним исходные данные и формат работы с профильными исполнителями.',
                    actions: [{ title: 'Обсудить проект', page: 'contact' }],
                },
            ],
        },
        'future-settlements': {
            id: 'future-settlements',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Концепция развития территорий',
                    overline: 'АРХИТЕКТУРА ЖИЗНИ · ГОРОД СВЕТА',
                    title: 'Будущее, в котором хочется жить.',
                    lead: 'Новые стандарты комплексного развития территорий России. Концепция сети современных поселений, объединяющая преимущества города, возможности сельских территорий и силу сообщества.',
                    actions: [
                        { title: 'Предложить площадку', page: 'offer-site' },
                        { title: 'Обсудить участие', page: 'join' },
                    ],
                },
                {
                    kind: 'aside',
                    label: '05 / АВТОР КОНЦЕПЦИИ',
                    title: 'Светлана Сердюкова — Архитектор Света',
                    note: 'Архитектор, художник, стратег. Создатель метода «Линия Света». Автор концепции «Город Света».',
                },
                {
                    kind: 'text',
                    overline: '06 / РЕАЛИЗАЦИЯ ПРОЕКТА',
                    title: '«ТройкаГрад»',
                    paragraphs: [
                        'Международный потребительский кооператив социальных инициатив «ТройкаГрад» — концепция сети современных поселений.',
                        'У каждой территории — свой потенциал. Проект предполагает развитие с учётом особенностей площадок, существующих сообществ и возможностей.',
                    ],
                },
                {
                    kind: 'cards',
                    title: 'Образы территорий',
                    items: [
                        { title: 'Новое качество жизни', text: 'Среда, где хочется жить и развиваться.', image: 'gorod-sveta-01-novoe-kachestvo-zhizni.webp' },
                        { title: 'Просторы России', text: 'Масштаб территорий и потенциал регионов.', image: 'gorod-sveta-02-prostory-rossii.webp' },
                        { title: 'Гармония с природой', text: 'Связь поселения с ландшафтом и экологией места.', image: 'gorod-sveta-03-garmoniya-s-prirodoy.webp' },
                        { title: 'Развитие территорий', text: 'Комплексный подход к освоению и сообществу.', image: 'gorod-sveta-04-razvitie-territoriy.webp' },
                    ],
                },
                {
                    kind: 'steps',
                    overline: 'СОБЫТИЯ 2026',
                    title: 'Ход проекта',
                    items: [
                        { num: '08.06', title: 'Стратегическое совещание', text: 'На площадке «Богдарня» обсуждали малоэтажное строительство и развитие проекта.' },
                        { num: '11.06', title: 'Соглашение о сотрудничестве', text: 'Сообщение о подписании многостороннего соглашения на форуме «Девелопмент и недвижимость».' },
                        { num: '09–10.10', title: 'Обучение и первое соглашение', text: 'МПКСИ «ТРОЙКАГРАД» подписал первое соглашение с НПО «РУСЬ».' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Вместе мы можем больше.',
                    text: 'Если у вас есть территория, компетенции или интерес к совместному развитию — начнём с разговора.',
                    actions: [
                        { title: 'Представить компанию', page: 'join' },
                        { title: 'Предложить площадку', page: 'offer-site' },
                    ],
                },
            ],
        },
        'interior-design': {
            id: 'interior-design',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'АРХИТЕКТУРА ИНТЕРЬЕРА',
                    title: 'Пространства, в которых удобно жить и работать',
                    lead: 'Проектируем впечатление и повседневный опыт: планировка, свет, материалы, эргономика и характер пространства.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'ПРОСТРАНСТВА',
                    title: 'Интерьеры с характером',
                    items: [
                        { title: 'Гостиная', text: 'Концепт интерьера: пространство для встреч, отдыха и жизни.', image: 'interior-living.webp' },
                        { title: 'Обеденная зона', text: 'Концепт интерьера: материалы и свет в ежедневном сценарии.', image: 'interior-dining.webp' },
                        { title: 'Галерейное пространство', text: 'Концепт интерьера: экспозиция, маршруты и работа со светом.', image: 'interior-gallery.webp' },
                        { title: 'Панорамная гостиная', text: 'Концепт интерьера: естественный свет и выразительные материалы.', image: 'interior-panoramic-living-41.webp' },
                        { title: 'Lounge', text: 'Концепт интерьера: атмосфера отдыха и общения.', image: 'interior-lounge.webp' },
                        { title: 'Коммерческое лобби', text: 'Концепт интерьера: общественное пространство с зоной приёма.', image: 'interior-commercial-lobby-new.webp' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ДЛЯ КОГО',
                    title: 'Дизайн как инструмент задачи',
                    paragraphs: [
                        'Частным заказчикам — дом, квартира, загородная резиденция: планировка и эстетика под стиль жизни.',
                        'Бизнесу — офисы, шоурумы, общественные пространства и клиентский опыт.',
                        'Выставкам — экспозиции, презентационные пространства, маршруты посетителей.',
                    ],
                },
                {
                    kind: 'steps',
                    overline: 'ЭТАПЫ',
                    title: 'От брифа до согласованного решения',
                    items: [
                        { num: '01', title: 'Задача', text: 'Тип объекта, площадь, сценарии и предпочтения.' },
                        { num: '02', title: 'Концепция', text: 'Планировка, настроение, материалы, референсы.' },
                        { num: '03', title: 'Реализация', text: 'Состав документации и работ обсуждается с исполнителем.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Обсудим пространство и задачи',
                    text: 'Расскажите об объекте. Уточним исходные данные и формат работы с профильными исполнителями.',
                    actions: [{ title: 'Обсудить проект', page: 'contact' }],
                },
            ],
        },
        'fast-buildings': {
            id: 'fast-buildings',
            contact: 'korobeinikov',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления / Строительство',
                    overline: 'БЫСТРОВОЗВОДИМЫЕ ЗДАНИЯ',
                    title: 'Быстровозводимые здания для производства, логистики и бизнеса',
                    lead: 'Склады, производственные и сервисные корпуса. Конструкцию, инженерную часть и этапность определяем под назначение здания и параметры участка.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'ЧТО ВХОДИТ',
                    title: 'От металлокаркаса до готового здания',
                    items: [
                        { title: 'Монтаж металлокаркаса', text: 'Сборка несущей системы для будущего здания.', image: 'fast-steel-frame.webp' },
                        { title: 'Стеновые и кровельные панели', text: 'Формирование защищённого контура здания.', image: 'fast-roof-panels.webp' },
                        { title: 'Готовый производственный корпус', text: 'Здание с учётом технологии, инженерии и логистики.', image: 'fast-finished-hangar.webp' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ПОДХОД',
                    title: 'Конструктив, инженерия и эксплуатация',
                    paragraphs: [
                        'Технология подбирается после проверки исходных условий, а не по одной типовой фотографии.',
                        'Учитываем габариты, пролёты и нагрузки; температурный режим и ограждающие конструкции; вентиляцию, электроснабжение и инженерные сети; условия участка и возможности расширения.',
                    ],
                },
                {
                    kind: 'steps',
                    overline: 'ПОРЯДОК РАБОТЫ',
                    title: 'От первого обращения до предложения',
                    items: [
                        { num: '01', title: 'Задача', text: 'Получаем назначение объекта, площадь и параметры участка.' },
                        { num: '02', title: 'Проработка', text: 'Обсуждаем конструктив, инженерные решения и состав работ.' },
                        { num: '03', title: 'Предложение', text: 'Согласуем этапы, сроки и условия дальнейшей работы.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Обсудим быстровозводимый объект',
                    text: 'Владимир Коробейников · +7 (495) 128-77-50. Расскажите о назначении здания и площадке.',
                    actions: [
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                        { title: 'Обсудить проект', page: 'contact' },
                    ],
                },
            ],
        },
        industrial: {
            id: 'industrial',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления / Строительство',
                    overline: 'ПРОМЫШЛЕННОЕ СТРОИТЕЛЬСТВО',
                    title: 'Промышленное строительство и генподряд для производственных объектов',
                    lead: 'Производственные корпуса, складская инфраструктура и комплексные строительные задачи. Объединяем профильные компетенции под параметры конкретного объекта.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'ЧТО ВХОДИТ',
                    title: 'Строительные задачи бизнеса',
                    items: [
                        { title: 'Производственные объекты', text: 'Промышленные здания, корпуса и расширение производственных мощностей.', image: 'industrial-workshop-frame.webp' },
                        { title: 'Логистика и склады', text: 'Складская инфраструктура, организация потоков и инженерных зон.', image: 'industrial-logistics-new.webp' },
                        { title: 'Развитие площадок', text: 'Подготовка территории и координация строительства с действующей инфраструктурой.', image: 'industrial-plant-expansion.webp' },
                        { title: 'Инженерная команда', text: 'Совместная проработка технических решений на объекте.', image: 'industrial-engineering-team.webp' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ПОДХОД',
                    title: 'От исходных данных — к составу работ и предложению',
                    paragraphs: [
                        'Изучаем технологическую задачу, существующую инфраструктуру и ограничения площадки.',
                        'Определяем, где нужны инженерные обследования, проектные решения, инжиниринговые компетенции и строительные подрядчики.',
                    ],
                },
                {
                    kind: 'steps',
                    title: 'От первого обращения до предложения',
                    items: [
                        { num: '01', title: 'Исходные данные', text: 'Площадка, назначение, документация, сроки и бюджетный ориентир.' },
                        { num: '02', title: 'Формирование решения', text: 'Уточняем состав работ, исполнителей и необходимые согласования.' },
                        { num: '03', title: 'Коммерческое предложение', text: 'Определяем этапы и условия дальнейшей проработки.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Обсудим ваш промышленный объект',
                    text: 'Для модернизации площадки полезны точные измерения: 3D-сканирование зданий и геодезическая съёмка территорий.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: '3D-сканирование', page: 'scanning' },
                    ],
                },
            ],
        },
        commercial: {
            id: 'commercial',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления / Строительство',
                    overline: 'КОНСОРЦИУМ «МОСПРОМСТРОЙ»',
                    title: 'Коммерческое строительство',
                    lead: 'Гостиницы, кафе, рестораны, магазины, офисы, банные и СПА-комплексы — коммерческие объекты со своими требованиями к технологии, клиентскому потоку и эксплуатации.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Все виды строительства', page: 'construction' },
                    ],
                },
                {
                    kind: 'cards',
                    title: 'Какие коммерческие объекты рассматриваем',
                    items: [
                        { title: 'Гостиницы и мини-отели', text: 'Концепт‑визуализация: планировка номеров, лобби и пространства для гостей.', image: 'commercial-hotel-entrance.webp' },
                        { title: 'Кафе и рестораны', text: 'Концепт‑визуализация: залы, кухни, фасад и терраса.', image: 'commercial-cafe-moscow-terrace.webp' },
                        { title: 'Магазины и торговые помещения', text: 'Концепт‑визуализация: входные группы, торговый зал и логика движения.', image: 'commercial-store-urban-block.webp' },
                        { title: 'Бани и СПА-комплексы', text: 'Концепт‑визуализация: зоны отдыха и сервисные пространства.', image: 'commercial-spa-complex.webp' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'КАК СТРОИТСЯ РАБОТА',
                    title: 'Под задачу бизнеса',
                    paragraphs: [
                        'Учитываем назначение объекта, клиентский поток, сценарии эксплуатации и требования к будущим арендаторам или гостям.',
                        'Можно обсудить проектирование, технического заказчика, координацию подрядчиков и возможный формат реализации коммерческого объекта — состав работ согласовывается отдельно.',
                        'Рассматриваем объекты в Москве и Подмосковье. Также может потребоваться дизайн помещений, быстровозводимая конструкция или подготовка площадки.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Обсудим ваш коммерческий объект',
                    text: 'Расскажите о назначении объекта, площадке, площади и желаемых сроках.',
                    actions: [{ title: 'Перейти к обсуждению проекта', page: 'contact' }],
                },
            ],
        },
        demolition: {
            id: 'demolition',
            contact: 'korobeinikov',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'ДЕМОНТАЖ И ПОДГОТОВКА ПЛОЩАДОК',
                    title: 'Освобождаем пространство для нового проекта',
                    lead: 'Организация демонтажа начинается с оценки существующего здания, условий площадки и требований к безопасности. Обсудим состав работ для вашего объекта.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                    ],
                },
                {
                    kind: 'cards',
                    title: 'Что входит в подготовку демонтажа',
                    items: [
                        { title: 'Оценка объекта', text: 'Осмотр здания, состояние конструкций и условия доступа до начала работ.', image: 'demolition-object-assessment.png' },
                        { title: 'Организация площадки', text: 'Ограждение, доступ техники, логистика и безопасная последовательность работ.', image: 'demolition-site-organization.png' },
                        { title: 'Следующий этап', text: 'Подготовка участка и рабочей схемы для следующей строительной задачи.', image: 'demolition-next-stage.png' },
                        { title: 'Подготовленная территория', text: 'Освобождённая площадка для дальнейших строительных работ.', image: 'demolition-cleared-site.webp' },
                    ],
                },
                {
                    kind: 'steps',
                    title: 'От первого обращения до предложения',
                    items: [
                        { num: '01', title: 'Обследование', text: 'Изучаем объект, конструкции, доступ и ограничения.' },
                        { num: '02', title: 'План', text: 'Определяем возможные этапы, требования безопасности и технику.' },
                        { num: '03', title: 'Предложение', text: 'Обсуждаем состав работ, вывоз и договорные условия.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Планируете демонтаж здания?',
                    text: 'Владимир Коробейников · +7 (495) 128-77-50. Пришлите местоположение, фото, примерные размеры и описание задачи.',
                    actions: [
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                        { title: 'Обсудить проект', page: 'contact' },
                    ],
                },
            ],
        },
        concrete: {
            id: 'concrete',
            contact: 'korobeinikov',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'МАТЕРИАЛЫ ДЛЯ СТРОИТЕЛЬСТВА',
                    title: 'Бетон под задачи вашего объекта',
                    lead: 'Поставка бетонных смесей требует точного согласования параметров, объёма и графика. Поможем сформировать запрос и обсудить условия с профильными исполнителями.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                    ],
                },
                {
                    kind: 'cards',
                    title: 'Бетон и железобетон для строительства',
                    items: [
                        { title: 'Производство бетонных смесей', text: 'Бетонный узел, подбор состава и согласование характеристик смеси.', image: 'concrete-batching-plant.webp' },
                        { title: 'Железобетонные изделия', text: 'Плиты и сборные изделия: номенклатура, размеры, партия и комплектация.', image: 'concrete-precast-products.webp' },
                        { title: 'Доставка на объект', text: 'Автобетоносмесители, условия разгрузки, объём партии и график подачи.', image: 'concrete-mixer-delivery.webp' },
                        { title: 'Бетонирование фундаментов', text: 'Подача смеси для монолитных работ и организация бетонирования.', image: 'concrete-foundation-pour.webp' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ПОДХОД',
                    title: 'Точные параметры вместо случайной цены',
                    paragraphs: [
                        'Для расчёта условий нужны параметры смеси или изделий, объём, место поставки и сроки.',
                        'Наличие, технические характеристики и исполнителя подтверждаем при подготовке предложения.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Согласуем поставку бетона',
                    text: 'Владимир Коробейников · +7 (495) 128-77-50. Подготовьте адрес объекта, марку смеси или тип изделий, объём и сроки.',
                    actions: [
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                        { title: 'Обсудить проект', page: 'contact' },
                    ],
                },
            ],
        },
        supply: {
            id: 'supply',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'СНАБЖЕНИЕ И КОМПЛЕКТАЦИЯ',
                    title: 'Поставка кабеля и электротехническая комплектация',
                    lead: 'Электротехническое оборудование, кабель и сопутствующие позиции по спецификации. Обсуждаем технические параметры, объёмы, логистику и условия поставки.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
                {
                    kind: 'cards',
                    title: 'Поставка по технической спецификации',
                    items: [
                        { title: 'Электротехническое оборудование', text: 'Подбор и запрос предложений по утверждённым характеристикам.', image: 'supply-electrical-equipment.webp' },
                        { title: 'Кабельная продукция', text: 'Ассортимент, сечение, марки, объёмы, условия и сроки поставки.', image: 'supply-cable-reels-new.webp' },
                    ],
                },
                {
                    kind: 'steps',
                    overline: 'ПРОЦЕСС',
                    title: 'Понятная последовательность',
                    items: [
                        { num: '01', title: 'Запрос', text: 'Пришлите спецификацию и исходные требования.' },
                        { num: '02', title: 'Уточнение', text: 'Проверка параметров, возможных замен и доступности.' },
                        { num: '03', title: 'Предложение', text: 'Стоимость, условия и график поставки.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Есть спецификация?',
                    text: 'Пришлите номенклатуру, объёмы и сроки — подготовим следующий шаг.',
                    actions: [{ title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' }],
                },
            ],
        },
        scanning: {
            id: 'scanning',
            contact: 'korobeinikov',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'ГЕОДЕЗИЯ · ЦИФРОВОЕ ОБСЛЕДОВАНИЕ',
                    title: '3D-сканирование и геодезическая съёмка: точные данные для сложных объектов',
                    lead: 'Сканируем высотные здания и сооружения, обследуем большие территории. Готовим облака точек, цифровые модели, обмерные чертежи и топографические планы для проектирования, реконструкции и строительства.',
                    actions: [
                        { title: 'Запросить расчёт стоимости', uri: 'tel:+74951287750' },
                        { title: 'Обсудить задачу', page: 'contact' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ДЛЯ СЛОЖНЫХ ОБЪЕКТОВ',
                    title: 'Мы решаем сложные задачи',
                    paragraphs: [
                        'Команда выполняет лазерное сканирование зданий и сооружений, геодезическую съёмку территорий и ландшафтов — от исторических зданий до промышленных комплексов.',
                        'Результат — согласованные по ТЗ материалы: облако точек, 3D-модель, топоплан, ЦМР, сечения, профили и обмерные чертежи. Форматы под Revit, AutoCAD, Civil 3D и другие САПР.',
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'ВИДЫ РАБОТ',
                    title: 'Снимаем объект с воздуха и с земли',
                    items: [
                        { title: 'Аэрофотосъёмка с БПЛА', text: 'Участки, промышленные площадки, кровли и внешняя инфраструктура.', image: 'drone-scan.webp' },
                        { title: 'Наземное лазерное сканирование', text: 'Корпуса, помещения, фасады, оборудование и сложные инженерные системы.', image: 'laser-scan.webp' },
                        { title: 'Облако точек', text: 'Цифровая геометрия существующего объекта для реконструкции и контроля.', image: 'scanning-point-cloud.webp' },
                        { title: 'Инженерная координация', text: 'Данные для проектирования и BIM-координации.', image: 'engineering-bim-coordination.webp' },
                    ],
                },
                {
                    kind: 'text',
                    title: 'Два направления измерений',
                    paragraphs: [
                        '3D-сканирование зданий: фасадная и внутренняя съёмка, анализ отклонений, облако точек и 3D/BIM-модель. Ориентир точности 3–5 мм при подходящих условиях — определяется для каждого объекта отдельно.',
                        'Геодезическая съёмка территорий: топосъёмка, ЦМР, горизонтали, сечения, расчёт объёмов, вынос осей и исполнительная съёмка. Масштаб топоплана 1:200–1:2000 и другие варианты по задаче.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Нужны точные исходные данные?',
                    text: 'Опишите объект, регион и желаемый состав материалов.',
                    actions: [
                        { title: 'Позвонить', uri: 'tel:+74951287750' },
                        { title: 'Обсудить задачу', page: 'contact' },
                    ],
                },
            ],
        },
        engineering: {
            id: 'engineering',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'ИНЖЕНЕРНЫЕ РЕШЕНИЯ',
                    title: 'Инженерная подготовка, проектная координация и инжиниринговые решения',
                    lead: 'Помогаем сформировать техническое задание, организовать инженерные обследования, определить проектные и инжиниринговые компетенции для модернизации и строительства.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'ИНЖЕНЕРНАЯ ПОДГОТОВКА',
                    title: 'Инженерные данные и проектная подготовка',
                    items: [
                        { title: 'Инженерные обследования', text: 'Исходное состояние, ограничения, оборудование, действующие сети.', image: 'engineering-site-review-2026.webp' },
                        { title: 'Проектная координация', text: 'Сведение архитектуры, технологических требований и инженерных систем.', image: 'engineering-bim-coordination.webp' },
                        { title: 'Подготовка к модернизации', text: 'Декомпозиция задачи и взаимодействие профильных участников.', image: 'engineering-production-team.webp' },
                    ],
                },
                {
                    kind: 'steps',
                    title: 'Как формируем состав работ',
                    items: [
                        { num: '01', title: 'Постановка задачи', text: 'Площадка, документация, требования и ограничения.' },
                        { num: '02', title: 'Оценка состава', text: 'Специалисты, методы, возможные согласования и этапы.' },
                        { num: '03', title: 'План работ', text: 'Письменное предложение после уточнения данных.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Нужна инженерная подготовка?',
                    text: 'Расскажите об объекте — предложим состав обследований и компетенций. При необходимости подключим 3D-сканирование.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: '3D-сканирование', page: 'scanning' },
                    ],
                },
            ],
        },
        models: {
            id: 'models',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / Направления',
                    overline: 'АРХИТЕКТУРНЫЕ МАКЕТЫ',
                    title: 'Покажите проект целиком — до начала строительства',
                    lead: 'Физический архитектурный макет или цифровая 3D-модель помогают обсуждать масштаб, архитектуру, территорию и будущий результат.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'ФОРМАТЫ',
                    title: 'Макет должен объяснять сложный проект сразу',
                    items: [
                        { title: 'Макет жилого квартала', text: 'Объёмы, размеры и планировочная структура для обсуждения проекта.', image: 'model-urban-quarter-digital.png' },
                        { title: 'Завод с характером', text: 'Художественная модель промышленной территории и её образа.', image: '17_model_industrial_park_concept.webp' },
                        { title: 'Макет стадиона', text: 'Физический макет спортивного комплекса.', image: 'model-stadium-final.webp' },
                    ],
                },
                {
                    kind: 'steps',
                    title: 'Как подготовить техническое задание',
                    items: [
                        { num: '01', title: 'Объект', text: 'Назначение макета, аудитория, регион и площадка.' },
                        { num: '02', title: 'Материалы', text: 'Планы, схемы, визуализации, желаемые размер и масштаб.' },
                        { num: '03', title: 'Предложение', text: 'Уточнение технологии, состава работ и стоимости с профильным партнёром.' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Подготовим запрос на архитектурный макет',
                    text: 'Расскажите об объекте и цели макета — уточним исходные данные и формат работы.',
                    actions: [{ title: 'Обсудить проект', page: 'contact' }],
                },
            ],
        },
        partners: {
            id: 'partners',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / МОСПРОМСТРОЙ',
                    overline: 'РУКОВОДИТЕЛЯМ КОМПАНИЙ',
                    title: 'Какую задачу вашей компании проще решить вместе?',
                    lead: 'У вас есть опыт, команда и бизнес. У других руководителей — решения, технологии и ресурсы, которые могут усилить ваши возможности. Давайте познакомимся и найдём точки совместного роста.',
                    actions: [
                        { title: 'Обсудить задачу компании', page: 'join' },
                        { title: 'О консорциуме', page: 'consortium' },
                    ],
                },
                {
                    kind: 'media',
                    image: 'partners-project-meeting.webp',
                    alt: 'Фото или иллюстрация встречи партнёров по проекту',
                    caption: 'Самостоятельные компании. Общие возможности. Участники консорциума.',
                },
                {
                    kind: 'steps',
                    overline: 'ПОЧЕМУ ОБЪЕДИНЯЮТСЯ',
                    title: 'Не обязательно делать всё своими силами',
                    items: [
                        { num: '01', title: 'Получать новые проекты', text: 'Выходить на заказы, где нужна команда из нескольких специализированных компаний.' },
                        { num: '02', title: 'Находить решения быстрее', text: 'Обмениваться практическим опытом с теми, кто уже проходил похожие ситуации.' },
                        { num: '03', title: 'Расширять возможности', text: 'Соединять производство, проектирование, инженерные и строительные компетенции.' },
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ОБЩИЙ ИНТЕРЕС',
                    title: 'Ваш бизнес остаётся вашим',
                    paragraphs: [
                        'МОСПРОМСТРОЙ объединяет руководителей и компании вокруг конкретных задач. Участники сохраняют самостоятельность, специализацию и репутацию, а формат работы по каждому проекту согласуют отдельно.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Готовы к первому разговору?',
                    text: 'Представьте компанию — обсудим взаимный интерес без обязательств.',
                    actions: [{ title: 'Представить компанию', page: 'join' }],
                },
            ],
        },
        projects: {
            id: 'projects',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / МОСПРОМСТРОЙ',
                    overline: 'ПРОЕКТЫ',
                    title: 'Направления проектов и компетенции участников',
                    lead: 'Строительство, архитектура и инженерия — от замысла и обследования до организации работ. Узнайте, какие компетенции можно объединить для вашей задачи.',
                    actions: [
                        { title: 'Обсудить проект', page: 'contact' },
                        { title: 'Представить объект', page: 'offer-site' },
                    ],
                },
                {
                    kind: 'cards',
                    overline: 'НАПРАВЛЕНИЯ ВОЗМОЖНОСТЕЙ',
                    title: 'Типы объектов и задачи для совместных проектов',
                    items: [
                        { title: 'Промышленные объекты', text: 'Здания, производственные корпуса и коммерческая инфраструктура.', page: 'industrial', more: 'Перейти →' },
                        { title: 'Быстровозводимые здания', text: 'Лёгкие промышленные и складские здания.', page: 'fast-buildings', more: 'Перейти →' },
                        { title: 'Частные резиденции', text: 'Проектирование и строительство домов.', page: 'dream-home', more: 'Перейти →' },
                        { title: 'Инженерные обследования', text: 'Сканирование территорий и существующих объектов.', page: 'scanning', more: 'Перейти →' },
                        { title: 'Архитектурные макеты', text: 'Физические и цифровые модели для презентаций.', page: 'models', more: 'Перейти →' },
                        { title: 'Развитие площадок', text: 'Участки, реконструкция и новые проекты.', page: 'offer-site', more: 'Перейти →' },
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Расскажите о вашем объекте',
                    text: 'Определим задачи, необходимые компетенции и возможный формат сотрудничества.',
                    actions: [{ title: 'Обсудить проект', page: 'contact' }],
                },
            ],
        },
        'offer-site': {
            id: 'offer-site',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Главная / МОСПРОМСТРОЙ',
                    overline: 'ПЛОЩАДКИ И ТЕРРИТОРИИ',
                    title: 'У участка может быть следующий сценарий развития',
                    lead: 'Реконструкция, новое строительство или совместная инициатива. Начинаем с понимания площадки, её статуса и задачи собственника.',
                    actions: [
                        { title: 'Обсудить площадку', page: 'contact' },
                        { title: 'Концепция территорий', page: 'future-settlements' },
                    ],
                },
                {
                    kind: 'media',
                    image: 'offer-site-land.webp',
                    alt: 'Концепт‑иллюстрация участка для развития',
                    caption: 'Объединяем компетенции. Развиваем проекты. Иллюстрация носит ознакомительный характер.',
                },
                {
                    kind: 'steps',
                    overline: 'ДЛЯ ПЕРВИЧНОГО РАЗГОВОРА',
                    title: 'Что важно знать о площадке',
                    items: [
                        { num: '01', title: 'Местоположение', text: 'Регион, населённый пункт, ориентиры и транспортная доступность.' },
                        { num: '02', title: 'Статус', text: 'Участок, здание, реконструкция или территория для развития.' },
                        { num: '03', title: 'Площадь и параметры', text: 'Размеры, ограничения и известные инженерные условия.' },
                        { num: '04', title: 'Правовые основания', text: 'Форма владения и наличие документов, которые можно обсудить.' },
                        { num: '05', title: 'Планируемая задача', text: 'Продажа, девелопмент, совместное освоение или реконструкция.' },
                        { num: '06', title: 'Контакт', text: 'Кто представляет предложение и как связаться.' },
                    ],
                },
                {
                    kind: 'text',
                    title: 'Сначала обсуждение — затем материалы',
                    paragraphs: [
                        'Конфиденциальные данные, документы о правах и подробные сведения передаются только после согласования адресата и условий обмена.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Есть площадка или существующее здание?',
                    text: 'Опишите местоположение, примерную площадь и задачу.',
                    actions: [{ title: 'Обсудить площадку', page: 'contact' }],
                },
            ],
        },
        privacy: {
            id: 'privacy',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Правовая информация',
                    overline: '152‑ФЗ · ВЕРСИЯ 2 · 01.03.2026',
                    title: 'Политика обработки персональных данных',
                    lead: 'Сайт mospromstroy.ru спроектирован так, чтобы не собирать информацию о пользователе: без форм анкет, без профилирующей аналитики и без скрытого трекинга. Политика нужна на случай добровольного обращения через Telegram, телефон или почту и для технических логов инфраструктуры.',
                },
                {
                    kind: 'text',
                    overline: '1. ОБЩИЕ ПОЛОЖЕНИЯ',
                    title: 'Зачем нужна политика',
                    paragraphs: [
                        'Консорциум «МОСПРОМСТРОЙ» в лице Коробейникова В.В. (далее — оператор персональных данных на данном информационном ресурсе) действует в форме кооперации, без образования юридического лица. Принимает и обрабатывает переданную информацию в соответствии с Федеральным законом от 27.07.2006 № 152‑ФЗ «О персональных данных» и разъясняет права субъекта персональных данных и обязанности оператора.',
                        'Запросы к оператору персональных данных: info@mospromstroy.ru, +7 (495) 128-77-50, Telegram @mospromstroy_bot. Договоры с заказчиками и участниками заключаются отдельно: стороной договора выступает соответствующий участник или иное согласованное лицо.',
                        'Сайт информационный и спроектирован так, чтобы не собирать сведения о посетителе: нет форм сбора персональных данных, нет счётчиков веб‑аналитики и маркетинговых пикселей. Просмотр страниц сам по себе не создаёт анкету или профиль пользователя.',
                        'Если вы сами обращаетесь через Telegram‑бот @mospromstroy_bot, телефон или info@mospromstroy.ru, обработка касается только данных, которые вы добровольно сообщаете для ответа. Отдельное согласие запрашивается в боте и в формах, если они появятся. Сайт не является публичной офертой.',
                    ],
                },
                {
                    kind: 'text',
                    overline: '2. КАКИЕ ДАННЫЕ ОБРАБАТЫВАЕМ',
                    title: 'Состав персональных данных',
                    paragraphs: [
                        'Сайт как информационный ресурс персональные данные посетителя не запрашивает и не накапливает, аналитику поведения пользователя не ведёт. Обработка анкетных данных начинается только если вы инициируете контакт.',
                        'При обращении по проекту или знакомстве компании мы можем получать: имя и фамилию; должность; наименование организации; номер телефона; адрес электронной почты; никнейм и идентификатор в Telegram; сведения о задаче, объекте, регионе и сроках; иные данные, которые вы добровольно сообщаете в переписке.',
                        'Предупреждение о хостинге: сайт размещается на GitHub Pages (инфраструктура github.io / GitHub). Сам сайт аналитику пользователя не собирает, однако хостинг‑провайдер может автоматически обрабатывать техническую информацию, необходимую для отдачи страниц (в частности IP‑адрес, сведения о браузере и устройстве, время и адрес запроса, служебные журналы). Такая обработка выполняется средствами GitHub по его правилам; мы не подключаем на сайте отдельные счётчики веб‑аналитики. Актуальные условия: политика конфиденциальности GitHub (docs.github.com / github.com/privacy). Подробнее — на странице «Файлы cookie».',
                        'На сайте могут публиковаться имя, должность, фотография и иные сведения об участниках консорциума и представителях (в том числе Коробейников В.В., Сердюкова С. и иные члены), а также материалы совместных встреч — в связи с их участием в консорциуме и для представления компетенций объединения. Публикация касается делового контекста участия, а не частных сведений.'
                    ],
                },
                {
                    kind: 'text',
                    overline: '3. ЦЕЛИ И ПРАВОВЫЕ ОСНОВАНИЯ',
                    title: 'Для чего нужны данные',
                    paragraphs: [
                        'Цели обработки: ответ на обращения; подготовка коммерческого предложения и переговоры; организация встреч и совместных проектов; ведение деловой переписки; исполнение договора, если он заключён; соблюдение требований законодательства; защита прав и законных интересов оператора.',
                        'Правовые основания (ст. 6 152‑ФЗ): согласие субъекта; обработка, необходимая для заключения и исполнения договора по инициативе субъекта; обработка, необходимая для осуществления прав и законных интересов оператора при условии, что не нарушаются права субъекта; иные основания, предусмотренные законом.',
                        'Специальные категории персональных данных и биометрия через сайт и бот намеренно не собираются. Просим не направлять паспортные данные, СНИЛС и иные избыточные сведения без отдельного запроса.',
                    ],
                },
                {
                    kind: 'text',
                    overline: '4. КАК ОБРАБАТЫВАЕМ И ХРАНИМ',
                    title: 'Действия с данными, сроки, передача',
                    paragraphs: [
                        'Обработка включает сбор, запись, систематизацию, накопление, хранение, уточнение, использование, передачу (предоставление, доступ), блокирование, удаление и уничтожение — в объёме, необходимом для целей обращения.',
                        'Данные обрабатываются с использованием средств автоматизации (сайт, мессенджеры, почта, облачные сервисы) и без них (телефонные переговоры, бумажные материалы при необходимости).',
                        'Срок хранения: до достижения целей обработки либо до отзыва согласия / требования об удалении — если иное не требуется законом или договором. Переписка по незаключённым обращениям, как правило, хранится не дольше 12 месяцев с даты последнего контакта, если нет оснований для более длительного хранения.',
                        'Передача третьим лицам возможна: подрядчикам и участникам консорциума — только в объёме, нужном для ответа на вашу задачу и с соблюдением конфиденциальности; хостинг‑провайдеру GitHub Pages и оператору связи/мессенджера — как инфраструктуре доставки; государственным органам — по законному требованию.',
                        'Трансграничная передача персональных данных не является нашей целью. Просмотр сайта через GitHub Pages может означать обработку технических данных инфраструктурой GitHub, в том числе за пределами РФ, по правилам GitHub. Для переписки при необходимости предложим канал на территории РФ (телефон, почта на домене .ru).',
                    ],
                },
                {
                    kind: 'text',
                    overline: '5. ПРАВА СУБЪЕКТА',
                    title: 'Что вы можете запросить',
                    paragraphs: [
                        'Вы вправе получить сведения об обработке ваших данных, требовать уточнения, блокирования или уничтожения при наличии оснований, отозвать согласие, обжаловать действия оператора в Роскомнадзор или суд.',
                        'Запросы направляйте на info@mospromstroy.ru с темой «Персональные данные». Мы ответим в сроки, установленные 152‑ФЗ. Для идентификации можем запросить подтверждение, что запрос исходит от субъекта данных.',
                        'Отзыв согласия не влияет на законность обработки, совершённой до отзыва, и не отменяет обработку, которая допускается без согласия.',
                    ],
                },
                {
                    kind: 'text',
                    overline: '6. ЗАЩИТА И ИНЫЕ СВЕДЕНИЯ',
                    title: 'Меры, изображения, изменения',
                    paragraphs: [
                        'Оператор принимает организационные и технические меры, разумные для характера обработки: ограничение доступа к переписке, использование рабочих аккаунтов, актуализация доступов, осторожность при обмене файлами.',
                        'Изображения на сайте: часть иллюстраций — архитектурные концепции, визуализации и обобщённые сцены, а не фотографии конкретных сданных объектов. Подписи и атрибуты изображений уточняют характер материала. Фотографии узнаваемых людей — участников консорциума и деловых встреч — публикуются в связи с их членством / участием в совместной деятельности консорциума.',
                        'Оператор вправе изменять Политику. Актуальная редакция публикуется на этой странице с указанием версии и даты. Существенные изменения, влияющие на уже данное согласие, могут потребовать повторного информирования.',
                        'Связанные документы: «Согласие на обработку персональных данных», «Файлы cookie», текст приветствия Telegram‑бота (см. каталог legal/ в исходниках сайта).',
                    ],
                },
                {
                    kind: 'cta',
                    overline: 'КОНТАКТЫ ПО ПДн',
                    title: 'Вопросы об обработке данных',
                    text: 'Напишите на info@mospromstroy.ru или в Telegram‑бот. Перед отправкой обращения можно ознакомиться с текстом согласия.',
                    actions: [
                        { title: 'Текст согласия', page: 'consent' },
                        { title: 'Файлы cookie', page: 'cookies' },
                        { title: 'Написать в Telegram', uri: 'https://t.me/mospromstroy_bot' },
                    ],
                },
            ],
        },
        cookies: {
            id: 'cookies',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Правовая информация',
                    overline: 'COOKIE · ВЕРСИЯ 2 · 01.03.2026',
                    title: 'Файлы cookie и схожие технологии',
                    lead: 'Сайт спроектирован так, чтобы не собирать информацию о пользователе. Ниже — что это значит для cookie и технических данных.',
                },
                {
                    kind: 'text',
                    overline: 'ТЕКУЩЕЕ СОСТОЯНИЕ',
                    title: 'Что используется сейчас',
                    paragraphs: [
                        'Сам сайт аналитику пользователя не собирает: нет Яндекс.Метрики, Google Analytics, маркетинговых пикселей и форм сбора данных о посетителе. Профиль поведения на стороне сайта не строится.',
                        'Предупреждение: хостинг — GitHub Pages (github.io / инфраструктура GitHub). При открытии страниц GitHub как провайдер хостинга может собирать и обрабатывать техническую информацию (IP, User‑Agent, журналы запросов и иные сведения, предусмотренные его политикой). Это не наша сайт‑аналитика; объём и цели такой обработки определяются GitHub.',
                        'Локальное хранилище браузера может использоваться только для навигации и интерфейса (например, адрес текущей страницы). Это функциональные данные, не маркетинговый трекинг.',
                    ],
                },
                {
                    kind: 'text',
                    overline: 'ЕСЛИ ПОДКЛЮЧИМ СОБСТВЕННУЮ АНАЛИТИКУ',
                    title: 'Что изменится при появлении наших счётчиков',
                    paragraphs: [
                        'Сейчас собственных счётчиков нет. Если подключим — появится уведомление (баннер) с возможностью принять или отклонить необязательные cookie.',
                        'В Политике и на этой странице укажем: название сервиса, цели, срок хранения, ссылку на политику поставщика и способ отключения.',
                        'Отказ от наших аналитических cookie не блокирует просмотр информационных страниц. Техническая обработка на стороне GitHub Pages при этом может сохраняться как часть работы хостинга.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Связанные документы',
                    text: 'Порядок обработки персональных данных — в Политике. Текст согласия — на отдельной странице.',
                    actions: [
                        { title: 'Политика ПДн', page: 'privacy' },
                        { title: 'Согласие', page: 'consent' },
                    ],
                },
            ],
        },
        consent: {
            id: 'consent',
            contact: 'rotan',
            blocks: [
                {
                    kind: 'hero',
                    crumb: 'Правовая информация',
                    overline: 'СОГЛАСИЕ · ВЕРСИЯ 2 · 01.03.2026',
                    title: 'Согласие на обработку персональных данных',
                    lead: 'Текст для чекбокса веб‑форм, стартового сценария Telegram‑бота и иных каналов, где вы оставляете контакты для ответа на обращение.',
                },
                {
                    kind: 'text',
                    overline: 'ФОРМУЛИРОВКА ДЛЯ ФОРМ И БОТА',
                    title: 'Согласие субъекта персональных данных',
                    paragraphs: [
                        'Я даю согласие Консорциуму «МОСПРОМСТРОЙ» в лице Коробейникова В.В. (далее — оператор персональных данных на данном информационном ресурсе; контакты: info@mospromstroy.ru, +7 (495) 128-77-50, Telegram @mospromstroy_bot), на обработку моих персональных данных, указанных в обращении, включая имя, телефон, адрес электронной почты, сведения об организации и содержание запроса.',
                        'Цель обработки — рассмотрение обращения, обратная связь, подготовка предложения и ведение деловой переписки. Способы обработки: сбор, запись, хранение, использование, передача участникам консорциума и подрядчикам в объёме, необходимом для ответа, удаление по достижении цели или по моему требованию.',
                        'Мне известно: консорциум действует в форме кооперации, без образования юридического лица; сам сайт аналитику пользователя не собирает; хостинг GitHub Pages (github.io / инфраструктура GitHub) может обрабатывать техническую информацию при просмотре страниц — по правилам GitHub, вне рамок настоящего согласия на ответ на обращение.',
                        'Согласие действует до его отзыва. Отозвать согласие можно письмом на info@mospromstroy.ru с темой «Отзыв согласия» (адресат — оператор персональных данных). С Политикой обработки персональных данных и сведениями о cookie я ознакомлен(а).',
                    ],
                },
                {
                    kind: 'text',
                    overline: 'КАК ИСПОЛЬЗОВАТЬ',
                    title: 'Чекбокс и ссылка',
                    paragraphs: [
                        'В веб‑форме: обязательный флажок «Согласен(на) на обработку персональных данных для ответа на обращение» со ссылкой на страницы «Согласие» и «Политика». Без отметки отправка формы недоступна.',
                        'В Telegram‑боте: до запроса телефона или карточки контакта показать краткое уведомление и кнопки «Согласен» / «Открыть политику». Текст приветствия — в файле legal/BOT_START_v2.txt.',
                        'Не объединяйте согласие на ПДн с согласием на рекламную рассылку. Маркетинговая рассылка — только отдельным явным согласием, если она появится.',
                    ],
                },
                {
                    kind: 'cta',
                    title: 'Документы рядом',
                    text: 'Политика и сведения о cookie помогают субъектам данных понять полный контекст обработки.',
                    actions: [
                        { title: 'Политика ПДн', page: 'privacy' },
                        { title: 'Файлы cookie', page: 'cookies' },
                        { title: 'Связаться', page: 'contact' },
                    ],
                },
            ],
        },
    };
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function $mol_test(set) {
        for (let name in set) {
            const code = set[name];
            const test = (typeof code === 'string') ? new Function('', code) : code;
            $_1.$mol_test_all.push(test);
        }
        $mol_test_schedule();
    }
    $_1.$mol_test = $mol_test;
    $_1.$mol_test_mocks = [];
    $_1.$mol_test_all = [];
    async function $mol_test_run() {
        for (var test of $_1.$mol_test_all) {
            let context = Object.create($$);
            for (let mock of $_1.$mol_test_mocks)
                await mock(context);
            const res = test(context);
            if ($mol_promise_like(res)) {
                await new Promise((done, fail) => {
                    res.then(done, fail);
                    setTimeout(() => fail(new Error('Test timeout: ' + test.name)), 1000);
                });
            }
        }
        $$.$mol_log3_done({
            place: '$mol_test',
            message: 'All tests passed',
            count: $_1.$mol_test_all.length,
        });
    }
    $_1.$mol_test_run = $mol_test_run;
    let scheduled = false;
    function $mol_test_schedule() {
        if (scheduled)
            return;
        scheduled = true;
        setTimeout(async () => {
            scheduled = false;
            await $mol_test_run();
            $$.$mol_test_complete();
        }, 1000);
    }
    $_1.$mol_test_schedule = $mol_test_schedule;
    $_1.$mol_test_mocks.push(context => {
        let seed = 0;
        context.Math = Object.create(Math);
        context.Math.random = () => Math.sin(seed++);
        const forbidden = ['XMLHttpRequest', 'fetch'];
        for (let api of forbidden) {
            context[api] = new Proxy(function () { }, {
                get() {
                    $mol_fail_hidden(new Error(`${api} is forbidden in tests`));
                },
                apply() {
                    $mol_fail_hidden(new Error(`${api} is forbidden in tests`));
                },
            });
        }
    });
    $mol_test({
        'mocked Math.random'($) {
            console.assert($.Math.random() === 0);
            console.assert($.Math.random() === Math.sin(1));
        },
        'forbidden XMLHttpRequest'($) {
            try {
                console.assert(void new $.XMLHttpRequest);
            }
            catch (error) {
                console.assert(error.message === 'XMLHttpRequest is forbidden in tests');
            }
        },
        'forbidden fetch'($) {
            try {
                console.assert(void $.fetch(''));
            }
            catch (error) {
                console.assert(error.message === 'fetch is forbidden in tests');
            }
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_test_complete() {
        process.exit(0);
    }
    $.$mol_test_complete = $mol_test_complete;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Argument must be Truthy
     * @deprecated use $mol_assert_equal instead
     */
    function $mol_assert_ok(value) {
        if (value)
            return;
        $mol_fail(new Error(`${value} ≠ true`));
    }
    $.$mol_assert_ok = $mol_assert_ok;
    /**
     * Argument must be Falsy
     * @deprecated use $mol_assert_equal instead
     */
    function $mol_assert_not(value) {
        if (!value)
            return;
        $mol_fail(new Error(`${value} ≠ false`));
    }
    $.$mol_assert_not = $mol_assert_not;
    /**
     * Handler must throw an error.
     * @example
     * $mol_assert_fail( ()=>{ throw new Error( 'Parse error' ) } ) // Passes because throws error
     * $mol_assert_fail( ()=>{ throw new Error( 'Parse error' ) } , 'Parse error' ) // Passes because throws right message
     * $mol_assert_fail( ()=>{ throw new Error( 'Parse error' ) } , Error ) // Passes because throws right class
     * @see https://mol.hyoo.ru/#!section=docs/=9q9dv3_fgxjsf
     */
    function $mol_assert_fail(handler, ErrorRight) {
        const fail = $.$mol_fail;
        try {
            $.$mol_fail = $.$mol_fail_hidden;
            handler();
        }
        catch (error) {
            $.$mol_fail = fail;
            if (typeof ErrorRight === 'string') {
                $mol_assert_equal(error.message ?? error, ErrorRight);
            }
            else {
                $mol_assert_equal(error instanceof ErrorRight, true);
            }
            return error;
        }
        finally {
            $.$mol_fail = fail;
        }
        $mol_fail(new Error('Not failed', { cause: { expect: ErrorRight } }));
    }
    $.$mol_assert_fail = $mol_assert_fail;
    /** @deprecated Use $mol_assert_equal */
    function $mol_assert_like(...args) {
        $mol_assert_equal(...args);
    }
    $.$mol_assert_like = $mol_assert_like;
    /**
     * All arguments must not be structural equal to each other.
     * @example
     * $mol_assert_unique( 1 , 2 , 3 ) // Passes
     * $mol_assert_unique( 1 , 1 , 2 ) // Fails because 1 === 1
     * @see https://mol.hyoo.ru/#!section=docs/=9q9dv3_fgxjsf
     */
    function $mol_assert_unique(...args) {
        for (let i = 0; i < args.length; ++i) {
            for (let j = 0; j < args.length; ++j) {
                if (i === j)
                    continue;
                if (!$mol_compare_deep(args[i], args[j]))
                    continue;
                return $mol_fail(new Error(`Uniquesess assertion failure`, { cause: { [i]: args[i], [i]: args[i] } }));
            }
        }
    }
    $.$mol_assert_unique = $mol_assert_unique;
    /**
     * All arguments must be structural equal each other.
     * @example
     * $mol_assert_like( [1] , [1] , [1] ) // Passes
     * $mol_assert_like( [1] , [1] , [2] ) // Fails because 1 !== 2
     * @see https://mol.hyoo.ru/#!section=docs/=9q9dv3_fgxjsf
     */
    function $mol_assert_equal(...args) {
        for (let i = 1; i < args.length; ++i) {
            if ($mol_compare_deep(args[0], args[i]))
                continue;
            return $mol_fail(new Error(`Equality assertion failure`, { cause: { 0: args[0], [i]: args[i] } }));
        }
    }
    $.$mol_assert_equal = $mol_assert_equal;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'must be false'() {
            $mol_assert_not(0);
        },
        'must be true'() {
            $mol_assert_ok(1);
        },
        'two must be equal'() {
            $mol_assert_equal(2, 2);
        },
        'three must be equal'() {
            $mol_assert_equal(2, 2, 2);
        },
        'two must be unique'() {
            $mol_assert_unique([2], [3]);
        },
        'three must be unique'() {
            $mol_assert_unique([1], [2], [3]);
        },
        'two must be alike'() {
            $mol_assert_equal([3], [3]);
        },
        'three must be alike'() {
            $mol_assert_equal([3], [3], [3]);
        },
        'two object must be alike'() {
            $mol_assert_equal({ a: 1 }, { a: 1 });
        },
        'three object must be alike'() {
            $mol_assert_equal({ a: 1 }, { a: 1 }, { a: 1 });
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'return result without errors'() {
            $mol_assert_equal($mol_try(() => false), false);
        },
        //'return error if thrown'() {
        //	
        //	const error = new Error( '$mol_try test error' )
        //	$mol_assert_equal( $mol_try( ()=> { throw error } ) , error )
        //	
        //} ,
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => $.$mol_fail_log = () => false);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_log3_come = () => { };
        $.$mol_log3_done = () => { };
        $.$mol_log3_fail = () => { };
        $.$mol_log3_warn = () => { };
        $.$mol_log3_rise = () => { };
        $.$mol_log3_area = () => () => { };
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'get'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777 }));
            $mol_assert_equal(proxy.foo, 777);
        },
        'has'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777 }));
            $mol_assert_equal('foo' in proxy, true);
        },
        'set'() {
            const target = { foo: 777 };
            const proxy = $mol_delegate({}, () => target);
            proxy.foo = 123;
            $mol_assert_equal(target.foo, 123);
        },
        'getOwnPropertyDescriptor'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777 }));
            $mol_assert_like(Object.getOwnPropertyDescriptor(proxy, 'foo'), {
                value: 777,
                writable: true,
                enumerable: true,
                configurable: true,
            });
        },
        'ownKeys'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777, [Symbol.toStringTag]: 'bar' }));
            $mol_assert_like(Reflect.ownKeys(proxy), ['foo', Symbol.toStringTag]);
        },
        'getPrototypeOf'() {
            class Foo {
            }
            const proxy = $mol_delegate({}, () => new Foo);
            $mol_assert_equal(Object.getPrototypeOf(proxy), Foo.prototype);
        },
        'setPrototypeOf'() {
            class Foo {
            }
            const target = {};
            const proxy = $mol_delegate({}, () => target);
            Object.setPrototypeOf(proxy, Foo.prototype);
            $mol_assert_equal(Object.getPrototypeOf(target), Foo.prototype);
        },
        'instanceof'() {
            class Foo {
            }
            const proxy = $mol_delegate({}, () => new Foo);
            $mol_assert_ok(proxy instanceof Foo);
            $mol_assert_ok(proxy instanceof $mol_delegate);
        },
        'autobind'() {
            class Foo {
            }
            const proxy = $mol_delegate({}, () => new Foo);
            $mol_assert_ok(proxy instanceof Foo);
            $mol_assert_ok(proxy instanceof $mol_delegate);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'span for same uri'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 4);
            const child = span.span(4, 5, 8);
            $mol_assert_equal(child.uri, 'test.ts');
            $mol_assert_equal(child.row, 4);
            $mol_assert_equal(child.col, 5);
            $mol_assert_equal(child.length, 8);
        },
        'span after of given position'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 4);
            const child = span.after(11);
            $mol_assert_equal(child.uri, 'test.ts');
            $mol_assert_equal(child.row, 1);
            $mol_assert_equal(child.col, 7);
            $mol_assert_equal(child.length, 11);
        },
        'slice span - regular'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 5);
            const child = span.slice(1, 4);
            $mol_assert_equal(child.row, 1);
            $mol_assert_equal(child.col, 4);
            $mol_assert_equal(child.length, 3);
            const child2 = span.slice(2, 2);
            $mol_assert_equal(child2.col, 5);
            $mol_assert_equal(child2.length, 0);
        },
        'slice span - negative'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 5);
            const child = span.slice(-3, -1);
            $mol_assert_equal(child.row, 1);
            $mol_assert_equal(child.col, 5);
            $mol_assert_equal(child.length, 2);
        },
        'slice span - out of range'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 5);
            $mol_assert_fail(() => span.slice(-1, 3), `End value '3' can't be less than begin value (test.ts#1:3/5)`);
            $mol_assert_fail(() => span.slice(1, 6), `End value '6' out of range (test.ts#1:3/5)`);
            $mol_assert_fail(() => span.slice(1, 10), `End value '10' out of range (test.ts#1:3/5)`);
        },
        'error handling'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 4);
            const error = span.error('Some error');
            $mol_assert_equal(error.message, 'Some error (test.ts#1:3/4)');
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'all cases of using maybe'() {
            $mol_assert_equal($mol_maybe(0)[0], 0);
            $mol_assert_equal($mol_maybe(false)[0], false);
            $mol_assert_equal($mol_maybe(null)[0], void 0);
            $mol_assert_equal($mol_maybe(void 0)[0], void 0);
            $mol_assert_equal($mol_maybe(void 0).map(v => v.toString())[0], void 0);
            $mol_assert_equal($mol_maybe(0).map(v => v.toString())[0], '0');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function check(tree, ideal) {
        $mol_assert_equal(tree.toString(), $$.$mol_tree2_from_string(ideal).toString());
    }
    $mol_test({
        'inserting'($) {
            check($.$mol_tree2_from_string(`
					a b c d
				`).insert($mol_tree2.struct('x'), 'a', 'b', 'c'), `
					a b x
				`);
            check($.$mol_tree2_from_string(`
					a b
				`).insert($mol_tree2.struct('x'), 'a', 'b', 'c', 'd'), `
					a b c x
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`)
                .insert($mol_tree2.struct('x'), 0, 0, 0), `
					a b x
				`);
            check($.$mol_tree2_from_string(`
					a b
				`)
                .insert($mol_tree2.struct('x'), 0, 0, 0, 0), `
					a b \\
						x
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`)
                .insert($mol_tree2.struct('x'), null, null, null), `
					a b x
				`);
            check($.$mol_tree2_from_string(`
					a b
				`)
                .insert($mol_tree2.struct('x'), null, null, null, null), `
					a b \\
						x
				`);
        },
        'updating'($) {
            check($.$mol_tree2_from_string(`
					a b c d
				`).update([], 'a', 'b', 'c')[0], `
					a b
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`).update([$mol_tree2.struct('x')])[0], `
					x
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`).update([$mol_tree2.struct('x'), $mol_tree2.struct('y')], 'a', 'b', 'c')[0], `
					a b
						x
						y
				`);
        },
        'deleting'($) {
            const base = $.$mol_tree2_from_string(`
				a b c d
			`);
            check(base.insert(null, 'a', 'b', 'c'), `
					a b
				`);
            check(base.update(base.select('a', 'b', 'c', null).kids, 'a', 'b', 'c')[0], `
					a b d
				`);
            check(base.insert(null, 0, 0, 0), `
					a b
				`);
        },
        'hack'($) {
            const res = $.$mol_tree2_from_string(`
				foo bar xxx
			`)
                .hack({
                'bar': (input, belt) => [input.struct('777', input.hack(belt))],
            });
            $mol_assert_equal(res.map(String), ['foo 777 xxx\n']);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'empty array'() {
            $mol_assert_equal($mol_array_chunks([], () => true), []);
        },
        'one chunk'() {
            $mol_assert_equal($mol_array_chunks([1, 2, 3, 4, 5], () => false), [[1, 2, 3, 4, 5]]);
        },
        'fixed size chunk'() {
            $mol_assert_equal($mol_array_chunks([1, 2, 3, 4, 5], 3), [[1, 2, 3], [4, 5]]);
        },
        'first empty chunk'() {
            $mol_assert_equal($mol_array_chunks([1, 2, 3, 4, 5], (_, i) => i === 0), [[1, 2, 3, 4, 5]]);
        },
        'chunk for every item'() {
            $mol_assert_equal($mol_array_chunks([1, 2, 3, 4, 5], () => true), [[1], [2], [3], [4], [5]]);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'tree parsing'($) {
            $mol_assert_equal($.$mol_tree2_from_string("foo\nbar\n").kids.length, 2);
            $mol_assert_equal($.$mol_tree2_from_string("foo\nbar\n").kids[1].type, "bar");
            $mol_assert_equal($.$mol_tree2_from_string("foo\n\n\n").kids.length, 1);
            $mol_assert_equal($.$mol_tree2_from_string("=foo\n\\bar\n").kids.length, 2);
            $mol_assert_equal($.$mol_tree2_from_string("=foo\n\\bar\n").kids[1].value, "bar");
            $mol_assert_equal($.$mol_tree2_from_string("foo bar \\pol\n").kids[0].kids[0].kids[0].value, "pol");
            $mol_assert_equal($.$mol_tree2_from_string("foo bar\n\t\\pol\n\t\\men\n").kids[0].kids[0].kids[1].value, "men");
            $mol_assert_equal($.$mol_tree2_from_string('foo bar \\text\n').toString(), 'foo bar \\text\n');
        },
        'Too many tabs'($) {
            const tree = `
				foo
						bar
			`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Too many tabs\ntest#3:1/6\n!!!!!!\n\t\t\t\t\t\tbar');
        },
        'Too few tabs'($) {
            const tree = `
					foo
				bar
			`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Too few tabs\ntest#3:1/4\n!!!!\n\t\t\t\tbar');
        },
        'Wrong nodes separator at start'($) {
            const tree = `foo\n \tbar\n`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Wrong nodes separator\ntest#2:1/2\n!!\n \tbar');
        },
        'Wrong nodes separator in the middle'($) {
            const tree = `foo  bar\n`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Wrong nodes separator\ntest#1:5/1\n    !\nfoo  bar');
        },
        'Unexpected EOF, LF required'($) {
            const tree = `	foo`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Unexpected EOF, LF required\ntest#1:5/1\n	   !\n	foo');
        },
        'Errors skip and collect'($) {
            const tree = `foo  bar`;
            const errors = [];
            const $$ = $.$mol_ambient({
                $mol_fail: (error) => {
                    errors.push(error.message);
                    return null;
                }
            });
            const res = $$.$mol_tree2_from_string(tree, 'test');
            $mol_assert_like(errors, [
                'Wrong nodes separator\ntest#1:5/1\n    !\nfoo  bar',
                'Unexpected EOF, LF required\ntest#1:9/1\n        !\nfoo  bar',
            ]);
            $mol_assert_equal(res.toString(), 'foo bar\n');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'fromJSON'() {
            $mol_assert_equal($mol_tree2_from_json([]).toString(), '/\n');
            $mol_assert_equal($mol_tree2_from_json([false, true]).toString(), '/\n\tfalse\n\ttrue\n');
            $mol_assert_equal($mol_tree2_from_json([0, 1, 2.3]).toString(), '/\n\t0\n\t1\n\t2.3\n');
            $mol_assert_equal($mol_tree2_from_json(new Uint16Array([1, 10, 255, 256, 65535])).toString(), '\\01 00 0A 00 FF 00 00 01\n\\FF FF\n');
            $mol_assert_equal($mol_tree2_from_json(['', 'foo', 'bar\nbaz']).toString(), '/\n\t\\\n\t\\foo\n\t\\\n\t\t\\bar\n\t\t\\baz\n');
            $mol_assert_equal($mol_tree2_from_json({ 'foo': false, 'bar\nbaz': 'lol' }).toString(), '*\n\tfoo false\n\t\\\n\t\t\\bar\n\t\t\\baz\n\t\t\\lol\n');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'FQN of anon function'($) {
            const $$ = Object.assign($, { $mol_func_name_test: (() => () => { })() });
            $mol_assert_equal($$.$mol_func_name_test.name, '');
            $mol_assert_equal($$.$mol_func_name($$.$mol_func_name_test), '$mol_func_name_test');
            $mol_assert_equal($$.$mol_func_name_test.name, '$mol_func_name_test');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'auto name'() {
            class Invalid extends $mol_error_mix {
            }
            const mix = new Invalid('foo');
            $mol_assert_equal(mix.name, 'Invalid_Error');
        },
        'simpe mix'() {
            const mix = new $mol_error_mix('foo', {}, new Error('bar'), new Error('lol'));
            $mol_assert_equal(mix.message, 'foo');
            $mol_assert_equal(mix.errors.map(e => e.message), ['bar', 'lol']);
        },
        'provide additional info'() {
            class Invalid extends $mol_error_mix {
            }
            const mix = new $mol_error_mix('Wrong password', {}, new Invalid('Too short', { value: 'p@ssw0rd', hint: '> 8 letters' }), new Invalid('Too simple', { value: 'p@ssw0rd', hint: 'need capital letter' }));
            const hints = [];
            if (mix instanceof $mol_error_mix) {
                for (const er of mix.errors) {
                    if (er instanceof Invalid) {
                        hints.push(er.cause?.hint ?? '');
                    }
                }
            }
            $mol_assert_equal(hints, ['> 8 letters', 'need capital letter']);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'init with overload'() {
            class X extends $mol_object {
                foo() {
                    return 1;
                }
            }
            var x = X.make({
                foo: () => 2,
            });
            $mol_assert_equal(x.foo(), 2);
        },
        'Context in instance inherits from class'($) {
            const custom = $.$mol_ambient({});
            class X extends $.$mol_object {
                static $ = custom;
            }
            $mol_assert_equal(new X().$, custom);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Collect deps'() {
            const pub1 = new $mol_wire_pub;
            const pub2 = new $mol_wire_pub;
            const sub = new $mol_wire_pub_sub;
            const bu1 = sub.track_on();
            try {
                pub1.promote();
                pub2.promote();
                pub2.promote();
            }
            finally {
                sub.track_cut();
                sub.track_off(bu1);
            }
            pub1.emit();
            pub2.emit();
            $mol_assert_like(sub.pub_list, [pub1, pub2, pub2]);
            const bu2 = sub.track_on();
            try {
                pub1.promote();
                pub1.promote();
                pub2.promote();
            }
            finally {
                sub.track_cut();
                sub.track_off(bu2);
            }
            pub1.emit();
            pub2.emit();
            $mol_assert_like(sub.pub_list, [pub1, pub1, pub2]);
        },
        'cyclic detection'($) {
            const sub1 = new $mol_wire_pub_sub;
            const sub2 = new $mol_wire_pub_sub;
            const bu1 = sub1.track_on();
            try {
                const bu2 = sub2.track_on();
                try {
                    $mol_assert_fail(() => sub1.promote(), 'Circular subscription');
                }
                finally {
                    sub2.track_cut();
                    sub2.track_off(bu2);
                }
            }
            finally {
                sub1.track_cut();
                sub1.track_off(bu1);
            }
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /// @todo right orderinng
    $.$mol_after_mock_queue = [];
    function $mol_after_mock_warp() {
        const queue = $.$mol_after_mock_queue.splice(0);
        for (const task of queue)
            task();
    }
    $.$mol_after_mock_warp = $mol_after_mock_warp;
    class $mol_after_mock_commmon extends $mol_object2 {
        task;
        promise = Promise.resolve();
        cancelled = false;
        id;
        constructor(task) {
            super();
            this.task = task;
            $.$mol_after_mock_queue.push(task);
        }
        destructor() {
            const index = $.$mol_after_mock_queue.indexOf(this.task);
            if (index >= 0)
                $.$mol_after_mock_queue.splice(index, 1);
        }
    }
    $.$mol_after_mock_commmon = $mol_after_mock_commmon;
    class $mol_after_mock_timeout extends $mol_after_mock_commmon {
        delay;
        constructor(delay, task) {
            super(task);
            this.delay = delay;
        }
    }
    $.$mol_after_mock_timeout = $mol_after_mock_timeout;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_tick = $mol_after_mock_commmon;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'Sync execution'() {
            class Sync extends $mol_object2 {
                static calc(a, b) {
                    return a + b;
                }
            }
            __decorate([
                $mol_wire_method
            ], Sync, "calc", null);
            $mol_assert_equal(Sync.calc(1, 2), 3);
        },
        async 'async <=> sync'() {
            class SyncAsync extends $mol_object2 {
                static async val(a) {
                    return a;
                }
                static sum(a, b) {
                    const syn = $mol_wire_sync(this);
                    return syn.val(a) + syn.val(b);
                }
                static async calc(a, b) {
                    return 5 + await $mol_wire_async(this).sum(a, b);
                }
            }
            $mol_assert_equal(await SyncAsync.calc(1, 2), 8);
        },
        async 'Idempotence control'() {
            class Idempotence extends $mol_object2 {
                static logs_idemp = 0;
                static logs_unidemp = 0;
                static log_idemp() {
                    this.logs_idemp += 1;
                }
                static log_unidemp() {
                    this.logs_unidemp += 1;
                }
                static async val(a) {
                    return a;
                }
                static sum(a, b) {
                    this.log_idemp();
                    this.log_unidemp();
                    const syn = $mol_wire_sync(this);
                    return syn.val(a) + syn.val(b);
                }
                static async calc(a, b) {
                    return 5 + await $mol_wire_async(this).sum(a, b);
                }
            }
            __decorate([
                $mol_wire_method
            ], Idempotence, "log_idemp", null);
            $mol_assert_equal(await Idempotence.calc(1, 2), 8);
            $mol_assert_equal(Idempotence.logs_idemp, 1);
            $mol_assert_equal(Idempotence.logs_unidemp, 3);
        },
        async 'Error handling'() {
            class Handle extends $mol_object2 {
                static async sum(a, b) {
                    $mol_fail(new Error('test error ' + (a + b)));
                }
                static check() {
                    try {
                        return $mol_wire_sync(Handle).sum(1, 2);
                    }
                    catch (error) {
                        if ($mol_promise_like(error))
                            $mol_fail_hidden(error);
                        $mol_assert_equal(error.message, 'test error 3');
                    }
                }
            }
            await $mol_wire_async(Handle).check();
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'test types'($) {
            class A {
                static a() {
                    return '';
                }
                static b() {
                    return $mol_wire_async(this).a();
                }
            }
        },
        async 'Latest method calls wins'($) {
            class NameLogger extends $mol_object2 {
                static $ = $;
                static first = [];
                static last = [];
                static send(next) {
                    $mol_wire_sync(this.first).push(next);
                    $$.$mol_wait_timeout(0);
                    this.last.push(next);
                }
            }
            const name = $mol_wire_async(NameLogger).send;
            name('john');
            const promise = name('jin');
            $.$mol_after_mock_warp();
            await promise;
            $mol_assert_equal(NameLogger.first, ['john', 'jin']);
            $mol_assert_equal(NameLogger.last, ['jin']);
        },
        async 'Latest function calls wins'($) {
            const first = [];
            const last = [];
            function send_name(next) {
                $mol_wire_sync(first).push(next);
                $$.$mol_wait_timeout(0);
                last.push(next);
            }
            const name = $mol_wire_async(send_name);
            name('john');
            const promise = name('jin');
            $.$mol_after_mock_warp();
            await promise;
            $mol_assert_equal(first, ['john', 'jin']);
            $mol_assert_equal(last, ['jin']);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'test types'($) {
            class A {
                static a() {
                    return Promise.resolve('');
                }
                static b() {
                    return $mol_wire_sync(this).a();
                }
            }
        },
        async 'test method from host'($) {
            let count = 0;
            class A {
                static a() {
                    return $mol_wire_sync(this).b();
                }
                static b() { return Promise.resolve(++count); }
            }
            $mol_assert_equal(await $mol_wire_async(A).a(), 1, count);
        },
        async 'test function'($) {
            let count = 0;
            class A {
                static a() {
                    return $mol_wire_sync(this.b)();
                }
                static b() { return Promise.resolve(++count); }
            }
            $mol_assert_equal(await $mol_wire_async(A).a(), 1, count);
        },
        async 'test construct itself'($) {
            class A {
                static instances = [];
                static a() {
                    const a = new ($mol_wire_sync(A))();
                    this.instances.push(a);
                    $mol_wire_sync(this).b();
                }
                static b() { return Promise.resolve(); }
            }
            await $mol_wire_async(A).a();
            $mol_assert_equal(A.instances.length, 2);
            $mol_assert_equal(A.instances[0] instanceof A, true);
            $mol_assert_equal(A.instances[0], A.instances[1]);
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_timeout = $mol_after_mock_timeout;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_work extends $mol_object2 {
        delay;
        task;
        id;
        constructor(delay, task) {
            super();
            this.delay = delay;
            this.task = task;
            this.id = requestIdleCallback(task, { timeout: delay });
        }
        destructor() {
            cancelIdleCallback(this.id);
        }
    }
    $.$mol_after_work = $mol_after_work;
    if (typeof requestIdleCallback !== 'function') {
        $.$mol_after_work = $mol_after_timeout;
    }
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_work = $mol_after_mock_timeout;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_wait_rest_async() {
        return new Promise(done => {
            new this.$mol_after_work(16, () => done(null));
        });
    }
    $.$mol_wait_rest_async = $mol_wait_rest_async;
    function $mol_wait_rest() {
        return this.$mol_wire_sync(this).$mol_wait_rest_async();
    }
    $.$mol_wait_rest = $mol_wait_rest;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test_mocks.push($ => {
            $.$mol_wait_timeout = function $mol_wait_timeout_mock(timeout) { };
            $.$mol_wait_timeout_async = async function $mol_wait_timeout_async_mock(timeout) { };
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_wait_timeout_async(timeout) {
        const promise = new $mol_promise();
        const task = new this.$mol_after_timeout(timeout, () => promise.done());
        return Object.assign(promise, {
            destructor: () => task.destructor()
        });
    }
    $.$mol_wait_timeout_async = $mol_wait_timeout_async;
    function $mol_wait_timeout(timeout) {
        return this.$mol_wire_sync(this).$mol_wait_timeout_async(timeout);
    }
    $.$mol_wait_timeout = $mol_wait_timeout;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test_mocks.push($ => {
            $.$mol_wait_rest = function $mol_wait_rest_mock() { };
            $.$mol_wait_rest_async = async function $mol_wait_rest_async_mock() { };
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        async 'exec timeout auto kill child process'($) {
            let close_mock = () => { };
            const error_message = 'Run error, timeout';
            function mol_run_spawn_sync_mock() {
                return {
                    output: [],
                    stdout: error_message,
                    stderr: '',
                    status: 0,
                    signal: null,
                    pid: 123,
                };
            }
            function mol_run_spawn_mock() {
                return {
                    on(name, cb) {
                        if (name === 'exit')
                            close_mock = cb;
                    },
                    kill() { close_mock(); }
                };
            }
            const context_mock = $.$mol_ambient({
                $mol_run_spawn_sync: mol_run_spawn_sync_mock,
                $mol_run_spawn: mol_run_spawn_mock
            });
            class $mol_run_mock extends $mol_run {
                static get $() { return context_mock; }
                static async_enabled() {
                    return true;
                }
            }
            let message = '';
            try {
                const res = await $mol_wire_async($mol_run_mock).spawn({
                    command: 'sleep 10',
                    dir: '.',
                    timeout: 10,
                    env: { 'MOL_RUN_ASYNC': '1' }
                });
            }
            catch (e) {
                message = e.message;
            }
            $mol_assert_equal(message, error_message);
        }
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    function $mol_dom_serialize(node) {
        const serializer = new $mol_dom_context.XMLSerializer;
        return serializer.serializeToString(node);
    }
    $.$mol_dom_serialize = $mol_dom_serialize;
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
/** @jsxFrag $mol_jsx_frag */
var $;
(function ($) {
    $mol_test({
        'Make empty div'() {
            $mol_assert_equal(($mol_jsx("div", null)).outerHTML, '<div></div>');
        },
        'Define native field'() {
            const dom = $mol_jsx("input", { value: '123' });
            $mol_assert_equal(dom.outerHTML, '<input value="123">');
            $mol_assert_equal(dom.value, '123');
        },
        'Define classes'() {
            const dom = $mol_jsx("div", { class: 'foo bar' });
            $mol_assert_equal(dom.outerHTML, '<div class="foo bar"></div>');
        },
        'Define styles'() {
            const dom = $mol_jsx("div", { style: { color: 'red' } });
            $mol_assert_equal(dom.outerHTML, '<div style="color: red;"></div>');
        },
        'Define dataset'() {
            const dom = $mol_jsx("div", { dataset: { foo: 'bar' } });
            $mol_assert_equal(dom.outerHTML, '<div data-foo="bar"></div>');
        },
        'Define attributes'() {
            const dom = $mol_jsx("div", { lang: "ru", hidden: true });
            $mol_assert_equal(dom.outerHTML, '<div lang="ru" hidden=""></div>');
        },
        'Define child nodes'() {
            const dom = $mol_jsx("div", null,
                "hello",
                $mol_jsx("strong", null, "world"),
                "!");
            $mol_assert_equal(dom.outerHTML, '<div>hello<strong>world</strong>!</div>');
        },
        'Make fragment'() {
            const dom = $mol_jsx($mol_jsx_frag, null,
                $mol_jsx("br", null),
                $mol_jsx("hr", null));
            $mol_assert_equal($mol_dom_serialize(dom), '<br xmlns="http://www.w3.org/1999/xhtml" /><hr xmlns="http://www.w3.org/1999/xhtml" />');
        },
        'Spread fragment'() {
            const dom = $mol_jsx("div", null,
                $mol_jsx($mol_jsx_frag, null,
                    $mol_jsx("br", null),
                    $mol_jsx("hr", null)));
            $mol_assert_equal(dom.outerHTML, '<div><br><hr></div>');
        },
        'Function as component'() {
            const Button = (props, target) => {
                return $mol_jsx("button", { title: props.hint }, target());
            };
            const dom = $mol_jsx(Button, { id: "foo", hint: "click me" }, () => 'hey!');
            $mol_assert_equal(dom.outerHTML, '<button id="foo" title="click me" class="Button">hey!</button>');
        },
        'Nested guid generation'() {
            const Foo = () => {
                return $mol_jsx("div", null,
                    $mol_jsx(Bar, { id: "bar" },
                        $mol_jsx("img", { id: "icon" })));
            };
            const Bar = (props, icon) => {
                return $mol_jsx("span", null,
                    icon,
                    $mol_jsx("i", { id: "label" }));
            };
            const dom = $mol_jsx(Foo, { id: "foo" });
            $mol_assert_equal(dom.outerHTML, '<div id="foo" class="Foo"><span id="foo/bar" class="Foo_bar Bar"><img id="foo/icon" class="Foo_icon"><i id="foo/bar/label" class="Foo_bar_label Bar_label"></i></span></div>');
        },
        'Fail on non unique ids'() {
            const App = () => {
                return $mol_jsx("div", null,
                    $mol_jsx("span", { id: "bar" }),
                    $mol_jsx("span", { id: "bar" }));
            };
            $mol_assert_fail(() => $mol_jsx(App, { id: "foo" }), 'JSX already has tag with id "foo/bar"');
        },
        'Owner based guid generationn'() {
            const Foo = () => {
                return $mol_jsx("div", null,
                    $mol_jsx(Bar, { id: "middle", icon: () => $mol_jsx("img", { id: "icon" }) }));
            };
            const Bar = (props) => {
                return $mol_jsx("span", null, props.icon());
            };
            const dom = $mol_jsx(Foo, { id: "app" });
            $mol_assert_equal(dom.outerHTML, '<div id="app" class="Foo"><span id="app/middle" class="Foo_middle Bar"><img id="app/icon" class="Foo_icon"></span></div>');
        },
        'Fail on same ids from different caller'() {
            const Foo = () => {
                return $mol_jsx("div", null,
                    $mol_jsx("img", { id: "icon" }),
                    $mol_jsx(Bar, { id: "bar", icon: () => $mol_jsx("img", { id: "icon" }) }));
            };
            const Bar = (props) => {
                return $mol_jsx("span", null, props.icon());
            };
            $mol_assert_fail(() => $mol_jsx(Foo, { id: "foo" }), 'JSX already has tag with id "foo/icon"');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Lazy computed lists with native Array interface. $mol_range2_array is mutable but all derived ranges are immutable. */
    function $mol_range2(item = index => index, size = () => Number.POSITIVE_INFINITY) {
        const source = typeof item === 'function' ? new $mol_range2_array() : item;
        if (typeof item !== 'function') {
            item = index => source[index];
            size = () => source.length;
        }
        return new Proxy(source, {
            get(target, field) {
                if (typeof field === 'string') {
                    if (field === 'length')
                        return size();
                    const index = Number(field);
                    if (index < 0)
                        return undefined;
                    if (index >= size())
                        return undefined;
                    if (index === Math.trunc(index))
                        return item(index);
                }
                return $mol_range2_array.prototype[field];
            },
            set(target, field) {
                return $mol_fail(new TypeError(`Lazy range is read only (trying to set field ${JSON.stringify(field)})`));
            },
            ownKeys(target) {
                return [...Array(size())].map((v, i) => String(i)).concat('length');
            },
            getOwnPropertyDescriptor(target, field) {
                if (field === "length")
                    return {
                        value: size(),
                        writable: true,
                        enumerable: false,
                        configurable: false,
                    };
                const index = Number(field);
                if (index === Math.trunc(index))
                    return {
                        get: () => this.get(target, field, this),
                        enumerable: true,
                        configurable: true,
                    };
                return Object.getOwnPropertyDescriptor(target, field);
            }
        });
    }
    $.$mol_range2 = $mol_range2;
    class $mol_range2_array extends Array {
        // Lazy
        concat(...tail) {
            if (tail.length === 0)
                return this;
            if (tail.length > 1) {
                let list = this;
                for (let item of tail)
                    list = list.concat(item);
                return list;
            }
            return $mol_range2(index => index < this.length ? this[index] : tail[0][index - this.length], () => this.length + tail[0].length);
        }
        // Lazy
        filter(check, context) {
            const filtered = [];
            let cursor = -1;
            return $mol_range2(index => {
                while (cursor < this.length && index >= filtered.length - 1) {
                    const val = this[++cursor];
                    if (check(val, cursor, this))
                        filtered.push(val);
                }
                return filtered[index];
            }, () => cursor < this.length ? Number.POSITIVE_INFINITY : filtered.length);
        }
        // Diligent
        forEach(proceed, context) {
            for (let [key, value] of this.entries())
                proceed.call(context, value, key, this);
        }
        // Lazy
        map(proceed, context) {
            return $mol_range2(index => proceed.call(context, this[index], index, this), () => this.length);
        }
        // Diligent
        reduce(merge, result) {
            let index = 0;
            if (arguments.length === 1) {
                result = this[index++];
            }
            for (; index < this.length; ++index) {
                result = merge(result, this[index], index, this);
            }
            return result;
        }
        // Lazy
        toReversed() {
            return $mol_range2(index => this[this.length - 1 - index], () => this.length);
        }
        // Lazy
        slice(from = 0, to = this.length) {
            return $mol_range2(index => this[from + index], () => Math.min(to, this.length) - from);
        }
        // Lazy
        some(check, context) {
            for (let index = 0; index < this.length; ++index) {
                if (check.call(context, this[index], index, this))
                    return true;
            }
            return false;
        }
        every(check, context) {
            for (let index = 0; index < this.length; ++index) {
                if (!check.call(context, this[index], index, this))
                    return false;
            }
            return true;
        }
        reverse() {
            return $mol_fail(new TypeError(`Mutable reverse is forbidden. Use toReversed instead.`));
        }
        sort() {
            return $mol_fail(new TypeError(`Mutable sort is forbidden. Use toSorted instead.`));
        }
        indexOf(needle) {
            return this.findIndex(item => item === needle);
        }
        [Symbol.toPrimitive]() {
            return $mol_guid();
        }
    }
    $.$mol_range2_array = $mol_range2_array;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'lazy calls'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 10);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 10);
            $mol_assert_equal(list[-1], undefined);
            $mol_assert_equal(list[0], 0);
            $mol_assert_equal(list[9], 9);
            $mol_assert_equal(list[9.5], undefined);
            $mol_assert_equal(list[10], undefined);
            $mol_assert_equal(calls, 2);
        },
        'infinity list'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index));
            $mol_assert_equal(list.length, Number.POSITIVE_INFINITY);
            $mol_assert_equal(list[0], 0);
            $mol_assert_equal(list[4], 4);
            $mol_assert_equal(list[Number.MAX_SAFE_INTEGER], Number.MAX_SAFE_INTEGER);
            $mol_assert_equal(list[Number.POSITIVE_INFINITY], undefined);
            $mol_assert_equal(calls, 3);
        },
        'stringify'() {
            const list = $mol_range2(i => i, () => 5);
            $mol_assert_equal(list.toString(), '0,1,2,3,4');
            $mol_assert_equal(list.join(';'), '0;1;2;3;4');
        },
        'for-of'() {
            let log = '';
            for (let i of $mol_range2(i => i + 1, () => 5)) {
                log += i;
            }
            $mol_assert_equal(log, '12345');
        },
        'for-in'() {
            let log = '';
            for (let i in $mol_range2(i => i, () => 5)) {
                log += i;
            }
            $mol_assert_equal(log, '01234');
        },
        'forEach'() {
            let log = '';
            $mol_range2(i => i, () => 5).forEach(i => log += i);
            $mol_assert_equal(log, '01234');
        },
        'reduce'() {
            let calls = 0;
            const list = $mol_range2().slice(1, 6);
            $mol_assert_equal(list.reduce((s, v) => s + v), 15);
            $mol_assert_equal(list.reduce((s, v) => s + v, 5), 20);
        },
        'lazy concat'() {
            let calls1 = 0;
            let calls2 = 0;
            const list = $mol_range2(index => (++calls1, index), () => 5).concat([0, 1, 2, 3, 4], $mol_range2(index => (++calls2, index), () => 5));
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 15);
            $mol_assert_equal(list[0], 0);
            $mol_assert_equal(list[4], 4);
            $mol_assert_equal(list[5], 0);
            $mol_assert_equal(list[9], 4);
            $mol_assert_equal(list[10], 0);
            $mol_assert_equal(list[14], 4);
            $mol_assert_equal(list[15], undefined);
            $mol_assert_equal(calls1, 2);
            $mol_assert_equal(calls2, 2);
        },
        'lazy filter'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 15).filter(v => v % 2).slice(0, 3);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 3);
            $mol_assert_equal(list[0], 1);
            $mol_assert_equal(list[2], 5);
            $mol_assert_equal(list[3], undefined);
            $mol_assert_equal(calls, 8);
        },
        'lazy reverse'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 10).toReversed().slice(0, 3);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 3);
            $mol_assert_equal(list[0], 9);
            $mol_assert_equal(list[2], 7);
            $mol_assert_equal(list[3], undefined);
            $mol_assert_equal(calls, 2);
        },
        'lazy map'() {
            let calls1 = 0;
            let calls2 = 0;
            const source = $mol_range2(index => (++calls1, index), () => 5);
            const target = source.map((item, index, self) => {
                ++calls2;
                $mol_assert_equal(source, self);
                return index + 10;
            }, () => 5);
            $mol_assert_equal(true, target instanceof Array);
            $mol_assert_equal(target.length, 5);
            $mol_assert_equal(target[0], 10);
            $mol_assert_equal(target[4], 14);
            $mol_assert_equal(target[5], undefined);
            $mol_assert_equal(calls1, 2);
            $mol_assert_equal(calls2, 2);
        },
        'lazy slice'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 10).slice(3, 7);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 4);
            $mol_assert_equal(list[0], 3);
            $mol_assert_equal(list[3], 6);
            $mol_assert_equal(list[4], undefined);
            $mol_assert_equal(calls, 2);
        },
        'lazy some'() {
            let calls = 0;
            $mol_assert_equal(true, $mol_range2(index => (++calls, index), () => 5).some(v => v >= 2));
            $mol_assert_equal(calls, 3);
            $mol_assert_equal(false, $mol_range2(i => i, () => 0).some(v => true));
            $mol_assert_equal(true, $mol_range2(i => i).some(v => v > 5));
        },
        'lazy every'() {
            let calls = 0;
            $mol_assert_equal(false, $mol_range2(index => (++calls, index), () => 5).every(v => v < 2));
            $mol_assert_equal(calls, 3);
            $mol_assert_equal(true, $mol_range2(i => i, () => 0).every(v => false));
            $mol_assert_equal(false, $mol_range2(i => i).every(v => v < 5));
        },
        'lazyfy'() {
            let calls = 0;
            const list = $mol_range2([0, 1, 2, 3, 4, 5]).map(i => (++calls, i + 10)).slice(2);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 4);
            $mol_assert_equal(calls, 0);
            $mol_assert_equal(list[0], 12);
            $mol_assert_equal(list[3], 15);
            $mol_assert_equal(list[4], undefined);
            $mol_assert_equal(calls, 2);
        },
        'prevent modification'() {
            const list = $mol_range2(i => i, () => 5);
            $mol_assert_fail(() => list.push(4), TypeError);
            $mol_assert_fail(() => list.pop(), TypeError);
            $mol_assert_fail(() => list.unshift(4), TypeError);
            $mol_assert_fail(() => list.shift(), TypeError);
            $mol_assert_fail(() => list.splice(1, 2), TypeError);
            $mol_assert_fail(() => list[1] = 2, TypeError);
            $mol_assert_fail(() => list.reverse(), TypeError);
            $mol_assert_fail(() => list.sort(), TypeError);
            $mol_assert_equal(list.toString(), '0,1,2,3,4');
        }
    });
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
var $;
(function ($) {
    $mol_test({
        'nulls & undefineds'() {
            $mol_assert_ok($mol_compare_deep(null, null));
            $mol_assert_ok($mol_compare_deep(undefined, undefined));
            $mol_assert_not($mol_compare_deep(undefined, null));
            $mol_assert_not($mol_compare_deep({}, null));
        },
        'number'() {
            $mol_assert_ok($mol_compare_deep(1, 1));
            $mol_assert_ok($mol_compare_deep(Number.NaN, Number.NaN));
            $mol_assert_not($mol_compare_deep(1, 2));
            $mol_assert_ok($mol_compare_deep(Object(1), Object(1)));
            $mol_assert_not($mol_compare_deep(Object(1), Object(2)));
        },
        'POJO'() {
            $mol_assert_ok($mol_compare_deep({}, {}));
            $mol_assert_not($mol_compare_deep({ a: 1 }, { b: 2 }));
            $mol_assert_not($mol_compare_deep({ a: 1 }, { a: 2 }));
            $mol_assert_not($mol_compare_deep({}, { a: undefined }));
            $mol_assert_not($mol_compare_deep({ a: 1, b: 2 }, { b: 2, a: 1 }));
            $mol_assert_ok($mol_compare_deep({ a: { b: 1 } }, { a: { b: 1 } }));
            $mol_assert_ok($mol_compare_deep(Object.create(null), Object.create(null)));
        },
        'Array'() {
            $mol_assert_ok($mol_compare_deep([], []));
            $mol_assert_ok($mol_compare_deep([1, [2]], [1, [2]]));
            $mol_assert_not($mol_compare_deep([1, 2], [1, 3]));
            $mol_assert_not($mol_compare_deep([1, 2,], [1, 3, undefined]));
            $mol_assert_not($mol_compare_deep($mol_range2().slice(0, 0), new Array()));
            $mol_assert_not($mol_compare_deep($mol_range2(), $mol_range2()));
        },
        'Non POJO are different'() {
            class Thing extends Object {
            }
            $mol_assert_not($mol_compare_deep(new Thing, new Thing));
            $mol_assert_not($mol_compare_deep(() => 1, () => 1));
            $mol_assert_not($mol_compare_deep(new RangeError('Test error'), new RangeError('Test error')));
        },
        'POJO with symbols'() {
            const sym = Symbol();
            $mol_assert_ok($mol_compare_deep({ [sym]: true }, { [sym]: true }));
            $mol_assert_not($mol_compare_deep({ [Symbol()]: true }, { [Symbol()]: true }));
        },
        'same POJOs with cyclic reference'() {
            const a = { foo: {} };
            a['self'] = a;
            const b = { foo: {} };
            b['self'] = b;
            $mol_assert_ok($mol_compare_deep(a, b));
        },
        'same POJOs with cyclic reference with cache warmup'() {
            const obj1 = { test: 1, obj3: null };
            const obj1_copy = { test: 1, obj3: null };
            const obj2 = { test: 2, obj1 };
            const obj2_copy = { test: 2, obj1: obj1_copy };
            const obj3 = { test: 3, obj2 };
            const obj3_copy = { test: 3, obj2: obj2_copy };
            obj1.obj3 = obj3;
            obj1_copy.obj3 = obj3_copy;
            // warmup cache
            $mol_assert_not($mol_compare_deep(obj1, {}));
            $mol_assert_not($mol_compare_deep(obj2, {}));
            $mol_assert_not($mol_compare_deep(obj3, {}));
            $mol_assert_ok($mol_compare_deep(obj3, obj3_copy));
        },
        'Date'() {
            $mol_assert_ok($mol_compare_deep(new Date(12345), new Date(12345)));
            $mol_assert_not($mol_compare_deep(new Date(12345), new Date(12346)));
        },
        'RegExp'() {
            $mol_assert_ok($mol_compare_deep(/\x22/mig, /\x22/mig));
            $mol_assert_not($mol_compare_deep(/\x22/mig, /\x21/mig));
            $mol_assert_not($mol_compare_deep(/\x22/mig, /\x22/mg));
        },
        'Error'() {
            $mol_assert_not($mol_compare_deep(new Error('xxx'), new Error('xxx')));
            const fail = (message) => new Error(message);
            $mol_assert_ok($mol_compare_deep(...['xxx', 'xxx'].map(msg => new Error(msg))));
            $mol_assert_not($mol_compare_deep(...['xxx', 'yyy'].map(msg => new Error(msg))));
        },
        'Map'() {
            $mol_assert_ok($mol_compare_deep(new Map, new Map));
            $mol_assert_ok($mol_compare_deep(new Map([[1, [2]]]), new Map([[1, [2]]])));
            $mol_assert_ok($mol_compare_deep(new Map([[[1], 2]]), new Map([[[1], 2]])));
            $mol_assert_not($mol_compare_deep(new Map([[1, 2]]), new Map([[1, 3]])));
            $mol_assert_not($mol_compare_deep(new Map([[[1], 2]]), new Map([[[3], 2]])));
        },
        'Set'() {
            $mol_assert_ok($mol_compare_deep(new Set, new Set));
            $mol_assert_ok($mol_compare_deep(new Set([1, [2]]), new Set([1, [2]])));
            $mol_assert_not($mol_compare_deep(new Set([1]), new Set([2])));
        },
        'Uint8Array'() {
            $mol_assert_ok($mol_compare_deep(new Uint8Array, new Uint8Array));
            $mol_assert_ok($mol_compare_deep(new Uint8Array([0]), new Uint8Array([0])));
            $mol_assert_not($mol_compare_deep(new Uint8Array([0]), new Uint8Array([1])));
        },
        'DataView'() {
            $mol_assert_ok($mol_compare_deep(new DataView(new Uint8Array().buffer), new DataView(new Uint8Array().buffer)));
            $mol_assert_ok($mol_compare_deep(new DataView(new Uint8Array([0]).buffer), new DataView(new Uint8Array([0]).buffer)));
            $mol_assert_not($mol_compare_deep(new DataView(new Uint8Array([0]).buffer), new DataView(new Uint8Array([1]).buffer)));
        },
        'Serializale'() {
            class User {
                name;
                rand;
                constructor(name, rand = Math.random()) {
                    this.name = name;
                    this.rand = rand;
                }
                [Symbol.toPrimitive](mode) {
                    return this.name;
                }
            }
            $mol_assert_ok($mol_compare_deep(new User('Jin'), new User('Jin')));
            $mol_assert_not($mol_compare_deep(new User('Jin'), new User('John')));
        },
        'Iterable'() {
            $mol_assert_ok($mol_compare_deep(new URLSearchParams({ foo: 'bar' }), new URLSearchParams({ foo: 'bar' })));
            $mol_assert_not($mol_compare_deep(new URLSearchParams({ foo: 'xxx' }), new URLSearchParams({ foo: 'yyy' })));
            $mol_assert_not($mol_compare_deep(new URLSearchParams({ foo: 'xxx', bar: 'yyy' }), new URLSearchParams({ bar: 'yyy', foo: 'xxx' })));
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        // https://github.com/nin-jin/slides/tree/master/reactivity#component-states
        'Cached channel'($) {
            class App extends $mol_object2 {
                static $ = $;
                static value(next = 1) {
                    return next + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            $mol_assert_equal(App.value(), 2);
            App.value(2);
            $mol_assert_equal(App.value(), 3);
        },
        'Read Pushed'($) {
            class App extends $mol_object2 {
                static $ = $;
                static value(next = 0) {
                    return next;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            $mol_assert_equal(App.value(1), 1);
            $mol_assert_equal(App.value(), 1);
        },
        'Mem overrides mem'($) {
            class Base extends $mol_object2 {
                static $ = $;
                static value(next = 1) {
                    return next + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], Base, "value", null);
            class Middle extends Base {
                static value(next) {
                    return super.value(next) + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], Middle, "value", null);
            class App extends Middle {
                static value(next) {
                    return super.value(next) * 3;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            $mol_assert_equal(App.value(), 9);
            $mol_assert_equal(App.value(5), 21);
            $mol_assert_equal(App.value(), 21);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-consistency
        'Auto recalculation of cached values'($) {
            class App extends $mol_object2 {
                static $ = $;
                static xxx(next) {
                    return next || 1;
                }
                static yyy() {
                    return this.xxx() + 1;
                }
                static zzz() {
                    return this.yyy() + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "xxx", null);
            __decorate([
                $mol_wire_solo
            ], App, "yyy", null);
            __decorate([
                $mol_wire_solo
            ], App, "zzz", null);
            $mol_assert_equal(App.yyy(), 2);
            $mol_assert_equal(App.zzz(), 3);
            App.xxx(5);
            $mol_assert_equal(App.zzz(), 7);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-reasonability
        'Skip recalculation when actually no dependency changes'($) {
            const log = [];
            class App extends $mol_object2 {
                static $ = $;
                static xxx(next) {
                    log.push('xxx');
                    return next || 1;
                }
                static yyy() {
                    log.push('yyy');
                    return [Math.sign(this.xxx())];
                }
                static zzz() {
                    log.push('zzz');
                    return this.yyy()[0] + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "xxx", null);
            __decorate([
                $mol_wire_solo
            ], App, "yyy", null);
            __decorate([
                $mol_wire_solo
            ], App, "zzz", null);
            App.zzz();
            $mol_assert_like(log, ['zzz', 'yyy', 'xxx']);
            App.xxx(5);
            $mol_assert_like(log, ['zzz', 'yyy', 'xxx', 'xxx']);
            App.zzz();
            $mol_assert_like(log, ['zzz', 'yyy', 'xxx', 'xxx', 'yyy']);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#flow-auto
        'Flow: Auto'($) {
            class App extends $mol_object2 {
                static get $() { return $; }
                static source(next = 1) { return next; }
                static condition(next = true) { return next; }
                static counter = 0;
                static result() {
                    const res = this.condition() ? this.source() : 0;
                    return res + this.counter++;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "source", null);
            __decorate([
                $mol_wire_solo
            ], App, "condition", null);
            __decorate([
                $mol_wire_solo
            ], App, "result", null);
            $mol_assert_equal(App.result(), 1);
            $mol_assert_equal(App.counter, 1);
            App.source(10);
            $mol_assert_equal(App.result(), 11);
            $mol_assert_equal(App.counter, 2);
            App.condition(false);
            $mol_assert_equal(App.result(), 2);
            $mol_assert_equal(App.counter, 3);
            $mol_wire_fiber.sync();
            $mol_assert_equal(App.source(), 1);
            App.source(20);
            $mol_assert_equal(App.result(), 2);
            $mol_assert_equal(App.counter, 3);
            App.condition(true);
            $mol_assert_equal(App.result(), 23);
            $mol_assert_equal(App.counter, 4);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#dupes-equality
        'Dupes: Equality'($) {
            let counter = 0;
            class App extends $mol_object2 {
                static $ = $;
                static foo(next) {
                    return next ?? { numbs: [1] };
                }
                static bar() {
                    return { ...this.foo(), count: ++counter };
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "foo", null);
            __decorate([
                $mol_wire_solo
            ], App, "bar", null);
            $mol_assert_like(App.bar(), { numbs: [1], count: 1 });
            App.foo({ numbs: [1] });
            $mol_assert_like(App.bar(), { numbs: [1], count: 1 });
            App.foo({ numbs: [2] });
            $mol_assert_like(App.bar(), { numbs: [2], count: 2 });
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#cycle-fail
        'Cycle: Fail'($) {
            class App extends $mol_object2 {
                static $ = $;
                static foo() {
                    return this.bar() + 1;
                }
                static bar() {
                    return this.foo() + 1;
                }
                static test() {
                    $mol_assert_fail(() => App.foo(), 'Circular subscription');
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "foo", null);
            __decorate([
                $mol_wire_solo
            ], App, "bar", null);
            __decorate([
                $mol_wire_method
            ], App, "test", null);
            App.test();
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        // 'Update deps on push'( $ ) {
        // 	class App extends $mol_object2 {
        // 		static $ = $
        // 		@ $mol_wire_solo
        // 		static left( next = false ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static right( next = false ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static res( next?: boolean ) {
        // 			return this.left( next ) && this.right()
        // 		}
        // 	}
        // 	$mol_assert_equal( App.res(), false )
        // 	$mol_assert_equal( App.res( true ), false )
        // 	$mol_assert_equal( App.right( true ), true )
        // 	$mol_assert_equal( App.res(), true )
        // } ,
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        'Different order of pull and push'($) {
            class App extends $mol_object2 {
                static $ = $;
                static store(next = 0) {
                    return next;
                }
                static fast(next) {
                    return this.store(next);
                }
                static slow(next) {
                    if (next !== undefined)
                        this.slow(); // enforce pull before push
                    return this.store(next);
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "store", null);
            __decorate([
                $mol_wire_solo
            ], App, "fast", null);
            __decorate([
                $mol_wire_solo
            ], App, "slow", null);
            App.fast();
            $mol_assert_equal(App.slow(666), 666);
            $mol_assert_equal(App.fast(), App.slow(), 666);
            App.store(777);
            $mol_assert_equal(App.fast(), App.slow(), 777);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        'Actions inside invariant'($) {
            class App extends $mol_object2 {
                static $ = $;
                static count(next = 0) {
                    return next;
                }
                static count2() {
                    return this.count();
                }
                static res() {
                    const count = this.count2();
                    if (!count)
                        this.count(count + 1);
                    return count + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "count", null);
            __decorate([
                $mol_wire_solo
            ], App, "count2", null);
            __decorate([
                $mol_wire_solo
            ], App, "res", null);
            $mol_assert_like(App.res(), 1);
            App.count(5);
            $mol_assert_like(App.res(), 6);
        },
        async 'Toggle with async'($) {
            class App extends $mol_object2 {
                static $ = $;
                static checked(next = false) {
                    $$.$mol_wait_timeout(0);
                    return next;
                }
                static toggle() {
                    const prev = this.checked();
                    $mol_assert_unique(this.checked(!prev), prev);
                    // $mol_assert_equal( this.checked() , prev )
                }
                static res() {
                    return this.checked();
                }
                static test() {
                    $mol_assert_equal(App.res(), false);
                    App.toggle();
                    $mol_assert_equal(App.res(), true);
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "checked", null);
            __decorate([
                $mol_wire_method
            ], App, "toggle", null);
            __decorate([
                $mol_wire_solo
            ], App, "res", null);
            __decorate([
                $mol_wire_method
            ], App, "test", null);
            await $mol_wire_async(App).test();
        },
        // // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        // 'Stable order of multiple root'( $ ) {
        // 	class App extends $mol_object2 {
        // 		static $ = $
        // 		static counter = 0
        // 		@ $mol_wire_solo
        // 		static left_trigger( next = 0 ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static left_root() {
        // 			this.left_trigger()
        // 			return ++ this.counter
        // 		}
        // 		@ $mol_wire_solo
        // 		static right_trigger( next = 0 ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static right_root() {
        // 			this.right_trigger()
        // 			return ++ this.counter
        // 		}
        // 	}
        // 	$mol_assert_equal( App.left_root(), 1 )
        // 	$mol_assert_equal( App.right_root(), 2 )
        // 	App.right_trigger( 1 )
        // 	App.left_trigger( 1 )
        // 	$mol_wire_fiber.sync()
        // 	$mol_assert_equal( App.right_root(), 4 )
        // 	$mol_assert_equal( App.left_root(), 3 )
        // } ,
        // https://github.com/nin-jin/slides/tree/master/reactivity#error-store
        'Restore after error'($) {
            class App extends $mol_object2 {
                static get $() { return $; }
                static condition(next = false) { return next; }
                static broken() {
                    if (this.condition()) {
                        $mol_fail(new Error('test error'));
                    }
                    return 1;
                }
                static result() {
                    return this.broken();
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "condition", null);
            __decorate([
                $mol_wire_solo
            ], App, "broken", null);
            __decorate([
                $mol_wire_solo
            ], App, "result", null);
            $mol_assert_equal(App.result(), 1);
            App.condition(true);
            $mol_assert_fail(() => App.result(), 'test error');
            App.condition(false);
            $mol_assert_equal(App.result(), 1);
        },
        async 'Wait for data'($) {
            class App extends $mol_object2 {
                static $ = $;
                static async source() {
                    return 'Jin';
                }
                static middle() {
                    return $mol_wire_sync(this).source();
                }
                static target() {
                    return this.middle();
                }
                static test() {
                    $mol_assert_equal(App.target(), 'Jin');
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "middle", null);
            __decorate([
                $mol_wire_solo
            ], App, "target", null);
            __decorate([
                $mol_wire_method
            ], App, "test", null);
            await $mol_wire_async(App).test();
        },
        'Auto destroy on long alone'($) {
            let destroyed = false;
            class App extends $mol_object2 {
                static $ = $;
                static showing(next = true) {
                    return next;
                }
                static details() {
                    return {
                        destructor() {
                            destroyed = true;
                        }
                    };
                }
                static render() {
                    return this.showing() ? this.details() : null;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "showing", null);
            __decorate([
                $mol_wire_solo
            ], App, "details", null);
            __decorate([
                $mol_wire_solo
            ], App, "render", null);
            const details = App.render();
            $mol_assert_ok(details);
            App.showing(false);
            $mol_assert_not(App.render());
            App.showing(true);
            $mol_assert_equal(App.render(), details);
            $mol_wire_fiber.sync();
            $mol_assert_not(destroyed);
            App.showing(false);
            $mol_wire_fiber.sync();
            $mol_assert_ok(destroyed);
            App.showing(true);
            $mol_assert_unique(App.render(), details);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        async 'Hold pubs while wait async task'($) {
            class App extends $mol_object2 {
                static $ = $;
                static counter = 0;
                static resets(next) {
                    return ($mol_wire_probe(() => this.resets()) ?? -1) + 1;
                }
                static async wait() { }
                static value() {
                    return ++this.counter;
                }
                static result() {
                    if (this.resets())
                        $mol_wire_sync(this).wait();
                    return this.value();
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "resets", null);
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            __decorate([
                $mol_wire_solo
            ], App, "result", null);
            $mol_assert_equal(App.result(), 1);
            App.resets(null);
            $mol_wire_fiber.sync();
            $mol_assert_equal(await $mol_wire_async(App).result(), 1);
        },
        'Owned value has js-path name'() {
            class App extends $mol_object2 {
                static title() {
                    return new $mol_object2;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "title", null);
            $mol_assert_equal(`${App.title()}`, 'App.title<>');
        },
        'Unsubscribe from temp pubs on complete'($) {
            class Random extends $mol_object2 {
                static $ = $;
                static seed() {
                    return Math.random();
                }
                static resets(next) {
                    return Math.random();
                }
                static value() {
                    this.resets();
                    return this.seed();
                }
            }
            __decorate([
                $mol_wire_method
            ], Random, "seed", null);
            __decorate([
                $mol_wire_solo
            ], Random, "resets", null);
            __decorate([
                $mol_wire_solo
            ], Random, "value", null);
            const first = Random.value();
            Random.resets(null);
            $mol_assert_unique(Random.value(), first);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        async 'Error caching'($) {
            const next_cached = 123;
            class Some extends $mol_object2 {
                static $ = $;
                static data(id, next) {
                    if (next)
                        return next;
                    setTimeout(() => {
                        $mol_wire_async(this).data(id, next_cached);
                    }, 10);
                    $mol_fail_hidden(new Promise(() => { }));
                }
                static run() {
                    return this.data('1');
                }
            }
            __decorate([
                $mol_wire_plex
            ], Some, "data", null);
            __decorate([
                $mol_wire_method
            ], Some, "run", null);
            const val = await $mol_wire_async(Some).run();
            $mol_assert_equal(val, next_cached);
        },
        'Memoize by single simple key'($) {
            class Team extends $mol_object2 {
                static $ = $;
                static user_name(user, next) {
                    return next ?? user;
                }
                static user_names() {
                    return [
                        this.user_name('jin'),
                        this.user_name('john'),
                    ];
                }
            }
            __decorate([
                $mol_wire_plex
            ], Team, "user_name", null);
            __decorate([
                $mol_wire_solo
            ], Team, "user_names", null);
            $mol_assert_like(Team.user_names(), ['jin', 'john']);
            Team.user_name('jin', 'JIN');
            $mol_assert_like(Team.user_names(), ['JIN', 'john']);
        },
        'Memoize by single complex key'($) {
            class Map extends $mol_object2 {
                static $ = $;
                static tile(pos) {
                    return new String(`/tile=${pos}`);
                }
                static test() {
                    $mol_assert_like(this.tile([0, 1]), new String('/tile=0,1'));
                    $mol_assert_equal(this.tile([0, 1]), this.tile([0, 1]));
                }
            }
            __decorate([
                $mol_wire_plex
            ], Map, "tile", null);
            __decorate([
                $mol_wire_method
            ], Map, "test", null);
            Map.test();
        },
        'Owned value has js-path name'() {
            class App extends $mol_object2 {
                static like(friend) {
                    return new $mol_object2;
                }
                static relation([friend, props]) {
                    return new $mol_object2;
                }
            }
            __decorate([
                $mol_wire_plex
            ], App, "like", null);
            __decorate([
                $mol_wire_plex
            ], App, "relation", null);
            $mol_assert_equal(`${App.like(123)}`, 'App.like<123>');
            $mol_assert_equal(`${App.relation([123, [456]])}`, 'App.relation<[123,[456]]>');
        },
        'Deep deps'($) {
            class Fib extends $mol_object2 {
                static $ = $;
                static sums = 0;
                static value(index, next) {
                    if (next)
                        return next;
                    if (index < 2)
                        return 1;
                    ++this.sums;
                    return this.value(index - 1) + this.value(index - 2);
                }
            }
            __decorate([
                $mol_wire_plex
            ], Fib, "value", null);
            $mol_assert_equal(Fib.value(4), 5);
            $mol_assert_equal(Fib.sums, 3);
            Fib.value(1, 2);
            $mol_assert_equal(Fib.value(4), 8);
            $mol_assert_equal(Fib.sums, 6);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'Previous value'() {
            class Cache extends $mol_object2 {
                static store(next) {
                    if (!next)
                        return {};
                    return {
                        ...$mol_wire_probe(() => this.store()) ?? {},
                        ...next,
                    };
                }
            }
            __decorate([
                $mol_wire_solo
            ], Cache, "store", null);
            $mol_assert_like(Cache.store(), {});
            $mol_assert_like(Cache.store({ foo: 666 }), { foo: 666 });
            $mol_assert_like(Cache.store({ bar: 777 }), { foo: 666, bar: 777 });
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'run callback'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            $mol_assert_equal(Plus1.run(() => 2), 3);
        },
        'wrap function'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            const obj = {
                level: 2,
                pow: Plus1.func(function (a) {
                    return a ** this.level;
                })
            };
            $mol_assert_equal(obj.pow(2), 5);
        },
        'decorate field getter'() {
            class Plus1 extends $mol_wrapper {
                static last = 0;
                static wrap(task) {
                    return function (...args) {
                        return Plus1.last = (task.call(this, ...args) || 0) + 1;
                    };
                }
            }
            class Foo {
                static get two() {
                    return 1;
                }
                static set two(next) { }
            }
            __decorate([
                Plus1.field
            ], Foo, "two", null);
            $mol_assert_equal(Foo.two, 2);
            Foo.two = 3;
            $mol_assert_equal(Plus1.last, 2);
            $mol_assert_equal(Foo.two, 2);
        },
        'decorate instance method'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            class Foo1 {
                level = 2;
                pow(a) {
                    return a ** this.level;
                }
            }
            __decorate([
                Plus1.method
            ], Foo1.prototype, "pow", null);
            const Foo2 = Foo1;
            const foo = new Foo2;
            $mol_assert_equal(foo.pow(2), 5);
        },
        'decorate static method'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            class Foo {
                static level = 2;
                static pow(a) {
                    return a ** this.level;
                }
            }
            __decorate([
                Plus1.method
            ], Foo, "pow", null);
            $mol_assert_equal(Foo.pow(2), 5);
        },
        'decorate class'() {
            class BarInc extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        const foo = task.call(this, ...args);
                        foo.bar++;
                        return foo;
                    };
                }
            }
            let Foo = class Foo {
                bar;
                constructor(bar) {
                    this.bar = bar;
                }
            };
            Foo = __decorate([
                BarInc.class
            ], Foo);
            $mol_assert_equal(new Foo(2).bar, 3);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'memoize field'() {
            class Foo {
                static one = 1;
                static get two() {
                    return ++this.one;
                }
                static set two(next) { }
            }
            __decorate([
                $mol_memo.field
            ], Foo, "two", null);
            $mol_assert_equal(Foo.two, 2);
            $mol_assert_equal(Foo.two, 2);
            Foo.two = 3;
            $mol_assert_equal(Foo.two, 3);
            $mol_assert_equal(Foo.two, 3);
        },
    });
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
var $;
(function ($) {
    $mol_test({
        'Primitives'() {
            $mol_assert_equal($mol_key(null), 'null');
            $mol_assert_equal($mol_key(false), 'false');
            $mol_assert_equal($mol_key(true), 'true');
            $mol_assert_equal($mol_key(0), '0');
            $mol_assert_equal($mol_key(1n << 64n), '18446744073709551616n');
            $mol_assert_equal($mol_key(''), '""');
        },
        'Array & POJO'() {
            $mol_assert_equal($mol_key([null]), '[null]');
            $mol_assert_equal($mol_key({ foo: 0 }), '{"foo":0}');
            $mol_assert_equal($mol_key({ foo: [false] }), '{"foo":[false]}');
        },
        'Uint8Array'() {
            $mol_assert_equal($mol_key(new Uint8Array([1, 2])), 'Uint8Array([1,2])');
            $mol_assert_equal($mol_key([new Uint8Array([1, 2])]), '[Uint8Array([1,2])]');
            $mol_assert_equal($mol_key({ foo: new Uint8Array([1, 2]) }), '{"foo":Uint8Array([1,2])}');
        },
        'Function'() {
            const func = () => { };
            $mol_assert_equal($mol_key(func), $mol_key(func));
            $mol_assert_unique($mol_key(func), $mol_key(() => { }));
        },
        'Objects'() {
            class User {
            }
            const jin = new User();
            $mol_assert_equal($mol_key(jin), $mol_key(jin));
            $mol_assert_unique($mol_key(jin), $mol_key(new User()));
        },
        'Elements'() {
            const foo = $mol_jsx("div", null, "bar");
            $mol_assert_equal($mol_key(foo), $mol_key(foo));
            $mol_assert_unique($mol_key(foo), $mol_key($mol_jsx("div", null, "bar")));
        },
        'Custom JSON representation'() {
            class User {
                toJSON() { return 'jin'; }
            }
            $mol_assert_unique([$mol_key(new User)], [$mol_key(new User)]);
        },
        'Custom key handler'() {
            class User {
                name;
                age;
                constructor(name, age) {
                    this.name = name;
                    this.age = age;
                }
                [$mol_key_handle]() { return `User(${JSON.stringify(this.name)})`; }
            }
            $mol_assert_equal($mol_key([new User('jin', 16)]), $mol_key([new User('jin', 18)]), '[User("jin")]');
        },
        'Special native classes'() {
            $mol_assert_equal($mol_key(new Date('xyz')), 'Date(NaN)');
            $mol_assert_equal($mol_key(new Date(12345)), 'Date(12345)');
            $mol_assert_equal($mol_key(/./), '/./');
            $mol_assert_equal($mol_key(/\./gimsu), '/\\./gimsu');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_frame = $mol_after_mock_commmon;
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /** Watch and logs reactive states. Logger automatically added to test bundle which is adding to `test.html`. */
    class $mol_wire_log extends $mol_object2 {
        static watch(task) {
            return task;
        }
        static track(fiber) {
            const prev = $mol_wire_probe(() => this.track(fiber));
            let next;
            try {
                next = fiber.sync();
            }
            finally {
                for (const pub of fiber.pub_list) {
                    if (pub instanceof $mol_wire_fiber) {
                        this.track(pub);
                    }
                }
            }
            if (fiber.host === this)
                return next;
            if ($mol_compare_deep(prev, next)) {
                this.$.$mol_log3_rise({
                    message: '💧 Same',
                    place: fiber,
                });
            }
            else if (prev !== undefined) {
                this.$.$mol_log3_rise({
                    message: '🔥 Next',
                    place: fiber,
                    prev,
                });
            }
            return next;
        }
        static active() {
            try {
                this.watch()?.();
            }
            catch (error) {
                $mol_fail_log(error);
            }
            finally {
                for (const pub of $mol_wire_auto().pub_list) {
                    if (pub instanceof $mol_wire_fiber) {
                        this.track(pub);
                    }
                }
            }
        }
    }
    __decorate([
        $mol_mem
    ], $mol_wire_log, "watch", null);
    __decorate([
        $mol_mem_key
    ], $mol_wire_log, "track", null);
    __decorate([
        $mol_mem
    ], $mol_wire_log, "active", null);
    $.$mol_wire_log = $mol_wire_log;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_wire_log.active();
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'const returns stored value'() {
            const foo = { bar: $mol_const(Math.random()) };
            $mol_assert_equal(foo.bar(), foo.bar());
            $mol_assert_equal(foo.bar(), foo.bar['()']);
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'id auto generation'($) {
            class $mol_view_test_item extends $mol_view {
            }
            class $mol_view_test_block extends $mol_view {
                static $ = $;
                element(id) {
                    return new $mol_view_test_item();
                }
            }
            __decorate([
                $mol_mem_key
            ], $mol_view_test_block.prototype, "element", null);
            var x = $mol_view_test_block.Root(0);
            $mol_assert_equal(x.dom_node().id, '$mol_view_test_block.Root(0)');
            $mol_assert_equal(x.element(0).dom_node().id, '$mol_view_test_block.Root(0).element(0)');
        },
        'caching ref to dom node'($) {
            var x = new class extends $mol_view {
            };
            x.$ = $;
            $mol_assert_equal(x.dom_node(), x.dom_node());
        },
        'content render'($) {
            class $mol_view_test extends $mol_view {
                sub() {
                    return ['lol', 5];
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_tree();
            $mol_assert_equal(node.innerHTML, 'lol5');
        },
        'bem attributes generation'($) {
            class $mol_view_test_item extends $mol_view {
            }
            class $mol_view_test_block extends $mol_view {
                Element(id) {
                    return new $mol_view_test_item();
                }
            }
            __decorate([
                $mol_mem_key
            ], $mol_view_test_block.prototype, "Element", null);
            var x = new $mol_view_test_block();
            x.$ = $;
            $mol_assert_equal(x.dom_node().getAttribute('mol_view_test_block'), '');
            $mol_assert_equal(x.dom_node().getAttribute('mol_view'), '');
            $mol_assert_equal(x.Element(0).dom_node().getAttribute('mol_view_test_block_element'), '');
            $mol_assert_equal(x.Element(0).dom_node().getAttribute('mol_view_test_item'), '');
            $mol_assert_equal(x.Element(0).dom_node().getAttribute('mol_view'), '');
        },
        'render custom attributes'($) {
            class $mol_view_test extends $mol_view {
                attr() {
                    return {
                        'href': '#haha',
                        'required': true,
                        'hidden': false,
                    };
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_tree();
            $mol_assert_equal(node.getAttribute('href'), '#haha');
            $mol_assert_equal(node.getAttribute('required'), 'true');
            $mol_assert_equal(node.getAttribute('hidden'), null);
        },
        'render custom fields'($) {
            class $mol_view_test extends $mol_view {
                field() {
                    return {
                        'hidden': true
                    };
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_tree();
            $mol_assert_equal(node.hidden, true);
        },
        'attach event handlers'($) {
            var clicked = false;
            class $mol_view_test extends $mol_view {
                event() {
                    return {
                        'click': (next) => this.event_click(next)
                    };
                }
                event_click(next) {
                    clicked = true;
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_node();
            node.click();
            $mol_assert_ok(clicked);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test_mocks.push(context => {
        class $mol_state_arg_mock extends $mol_state_arg {
            static $ = context;
            static href(next) { return next || ''; }
            static go(next) {
                this.href(this.link(next));
            }
        }
        __decorate([
            $mol_mem
        ], $mol_state_arg_mock, "href", null);
        __decorate([
            $mol_action
        ], $mol_state_arg_mock, "go", null);
        context.$mol_state_arg = $mol_state_arg_mock;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        async 'storage level'() {
            // prevent async in tests
            await $mol_wire_async($mol_storage).level();
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class TestClass extends Uint8Array {
    }
    $mol_test({
        'Uint8Array vs itself'() {
            $mol_assert_ok($mol_compare_array(new Uint8Array, new Uint8Array));
            $mol_assert_ok($mol_compare_array(new Uint8Array([0]), new Uint8Array([0])));
            $mol_assert_not($mol_compare_array(new Uint8Array([0]), new Uint8Array([1])));
        },
        'Uint8Array vs subclassed array'() {
            $mol_assert_not($mol_compare_array(new Uint8Array, new TestClass));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'decode utf8 string'() {
            const str = 'Hello, ΧΨΩЫ';
            const encoded = new Uint8Array([72, 101, 108, 108, 111, 44, 32, 206, 167, 206, 168, 206, 169, 208, 171]);
            $mol_assert_equal($mol_charset_decode(encoded), str);
            $mol_assert_equal($mol_charset_decode(encoded, 'utf8'), str);
        },
        'decode empty string'() {
            const encoded = new Uint8Array([]);
            $mol_assert_equal($mol_charset_decode(encoded), '');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'encode empty'() {
            $mol_assert_equal($mol_charset_encode(''), new Uint8Array([]));
        },
        'encode 1 octet'() {
            $mol_assert_equal($mol_charset_encode('F'), new Uint8Array([0x46]));
        },
        'encode 2 octet'() {
            $mol_assert_equal($mol_charset_encode('Б'), new Uint8Array([0xd0, 0x91]));
        },
        'encode 3 octet'() {
            $mol_assert_equal($mol_charset_encode('ह'), new Uint8Array([0xe0, 0xa4, 0xb9]));
        },
        'encode 4 octet'() {
            $mol_assert_equal($mol_charset_encode('𐍈'), new Uint8Array([0xf0, 0x90, 0x8d, 0x88]));
        },
        'encode surrogate pair'() {
            $mol_assert_equal($mol_charset_encode('😀'), new Uint8Array([0xf0, 0x9f, 0x98, 0x80]));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'local get set delete'() {
            var key = '$mol_state_local_test:' + Math.random();
            $mol_assert_equal($mol_state_local.value(key), null);
            $mol_state_local.value(key, 123);
            $mol_assert_equal($mol_state_local.value(key), 123);
            $mol_state_local.value(key, null);
            $mol_assert_equal($mol_state_local.value(key), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test_mocks.push(context => {
        class $mol_state_local_mock extends $mol_state_local {
            static state = {};
            static value(key, next = this.state[key]) {
                return this.state[key] = (next || null);
            }
        }
        __decorate([
            $mol_mem_key
        ], $mol_state_local_mock, "value", null);
        context.$mol_state_local = $mol_state_local_mock;
    });
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
/** @jsxFrag $mol_jsx_frag */
var $;
(function ($) {
    $mol_test({
        'safe tag'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("div", null, "foo")])[0]), $mol_dom_serialize($mol_jsx("div", null, "foo")));
        },
        'bad tag'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("script", null, "alert('ahtung!')")])[0]), $mol_dom_serialize($mol_jsx($mol_jsx_frag, null, "alert('ahtung!')")));
        },
        'common attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { id: "foo" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", { id: "foo" }, "foo")));
        },
        'safe attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { href: "https://example.org/" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", { href: "https://example.org/" }, "foo")));
        },
        'bad attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { onclick: "alert('ahtung!')" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", null, "foo")));
        },
        'danger attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { href: "javascript:alert('ahtung!')" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", { href: "about:blank#javascript:alert('ahtung!')" }, "foo")));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_style_sheet_test1 extends $mol_view {
        Item() { return new $mol_view; }
    }
    $.$mol_style_sheet_test1 = $mol_style_sheet_test1;
    class $mol_style_sheet_test2 extends $mol_view {
        List() { return new $mol_style_sheet_test1; }
    }
    $.$mol_style_sheet_test2 = $mol_style_sheet_test2;
    $mol_test({
        'component block styles'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                display: 'block',
                zIndex: 1,
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tdisplay: block;\n\tz-index: 1;\n}\n');
        },
        'various units'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                width: '50%',
                height: '50px',
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\twidth: 50%;\n\theight: 50px;\n}\n');
        },
        'various functions'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const { calc } = $mol_style_func;
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                width: calc(`100% - 1px`),
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\twidth: calc(100% - 1px);\n}\n');
        },
        'property groups'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                flex: {
                    grow: 5,
                    shrink: 10,
                }
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tflex-grow: 5;\n\tflex-shrink: 10;\n}\n');
        },
        'custom properties'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                '--isVariable': 'yes',
                '--is_variable': 'no',
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\t--is-variable: yes;\n\t--is_variable: no;\n}\n');
        },
        'custom property groups'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                '--variable': {
                    test1: '5px',
                    test2: '10px',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\t--variable-test1: 5px;\n\t--variable-test2: 10px;\n}\n');
        },
        'property shorthand'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                padding: ['5px', 'auto'],
                margin: ['10px', 'auto'],
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tpadding: 5px auto;\n\tmargin: 10px auto;\n}\n');
        },
        'sequenced values'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const { url } = $mol_style_func;
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                background: {
                    image: [[url('foo')], [url('bar')]],
                    size: [['cover'], ['contain']],
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tbackground-image: url("foo"),url("bar");\n\tbackground-size: cover,contain;\n}\n');
        },
        'sequenced structs'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                box: {
                    shadow: [
                        {
                            inset: true,
                            x: 0,
                            y: 0,
                            blur: '0.5rem',
                            spread: 0,
                            color: 'red',
                        },
                        {
                            inset: false,
                            x: 0,
                            y: 0,
                            blur: '0.5rem',
                            spread: 0,
                            color: 'blue',
                        },
                    ],
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tbox-shadow: inset 0 0 0.5rem 0 red,0 0 0.5rem 0 blue;\n}\n');
        },
        'component block styles with pseudo class'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                ':focus': {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]:focus {\n\tdisplay: block;\n}\n');
        },
        'component block styles with pseudo element'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '::first-line': {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]::first-line {\n\tdisplay: block;\n}\n');
        },
        'component block styles with media query'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '@media': {
                    'print': {
                        display: 'block',
                    },
                    '(max-width: 640px)': {
                        display: 'inline',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n@media print {\n[mol_style_sheet_test] {\n\tdisplay: block;\n}\n}\n@media (max-width: 640px) {\n[mol_style_sheet_test] {\n\tdisplay: inline;\n}\n}\n');
        },
        'component block styles with attribute value'() {
            class $mol_style_sheet_test extends $mol_view {
                attr() {
                    return {
                        mol_theme: '$mol_theme_dark'
                    };
                }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '@': {
                    mol_theme: {
                        '$mol_theme_dark': {
                            display: 'block',
                        },
                    },
                    disabled: {
                        'true': {
                            width: '100%',
                        },
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]:where([mol_theme="$mol_theme_dark"]) {\n\tdisplay: block;\n}\n[mol_style_sheet_test]:where([disabled="true"]) {\n\twidth: 100%;\n}\n');
        },
        'component block styles with attribute value (short syntax)'() {
            class $mol_style_sheet_test extends $mol_view {
                attr() {
                    return {
                        mol_theme: '$mol_theme_dark'
                    };
                }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '[mol_theme]': {
                    '$mol_theme_dark': {
                        display: 'block',
                    },
                },
                '[disabled]': {
                    'true': {
                        width: '100%',
                    },
                    'false': {
                        width: '50%',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]:where([mol_theme="$mol_theme_dark"]) {\n\tdisplay: block;\n}\n[mol_style_sheet_test]:where([disabled="true"]) {\n\twidth: 100%;\n}\n[mol_style_sheet_test]:where([disabled="false"]) {\n\twidth: 50%;\n}\n');
        },
        'component element styles'() {
            class $mol_style_sheet_test extends $mol_view {
                Item() { return new $mol_view; }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                Item: {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test_item] {\n\tdisplay: block;\n}\n');
        },
        'component element of element styles'() {
            const sheet = $mol_style_sheet($mol_style_sheet_test2, {
                width: '100%',
                List: {
                    color: 'red',
                    Item: {
                        display: 'block',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test2] {\n\twidth: 100%;\n}\n[mol_style_sheet_test2_list] {\n\tcolor: red;\n}\n[mol_style_sheet_test2_list_item] {\n\tdisplay: block;\n}\n');
        },
        'component element styles with block attribute value'() {
            class $mol_style_sheet_test extends $mol_view {
                Item() { return new $mol_view; }
                attr() {
                    return {
                        mol_theme: '$mol_theme_dark',
                        disabled: true,
                    };
                }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                '@': {
                    mol_theme: {
                        '$mol_theme_dark': {
                            Item: {
                                color: 'red',
                            },
                        },
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test]:where([mol_theme="$mol_theme_dark"]) :where([mol_style_sheet_test_item]) {\n\tcolor: red;\n}\n');
        },
        'inner component styles by class'() {
            const sheet = $mol_style_sheet($mol_style_sheet_test2, {
                color: 'red',
                $mol_style_sheet_test1: {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test2] {\n\tcolor: red;\n}\n[mol_style_sheet_test2] :where([mol_style_sheet_test1]) {\n\tdisplay: block;\n}\n');
        },
        'child component styles by class'() {
            const sheet = $mol_style_sheet($mol_style_sheet_test2, {
                color: 'red',
                '>': {
                    $mol_style_sheet_test1: {
                        display: 'block',
                    },
                    $mol_style_sheet_test2: {
                        display: 'inline',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test2] {\n\tcolor: red;\n}\n[mol_style_sheet_test2] > :where([mol_style_sheet_test1]) {\n\tdisplay: block;\n}\n[mol_style_sheet_test2] > :where([mol_style_sheet_test2]) {\n\tdisplay: inline;\n}\n');
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test({
            'handle clicks by default'($) {
                let clicked = false;
                const clicker = $mol_button.make({
                    $,
                    click: (event) => { clicked = true; },
                });
                const element = clicker.dom_tree();
                const event = $mol_dom_context.document.createEvent('mouseevent');
                event.initEvent('click', true, true);
                element.dispatchEvent(event);
                $mol_assert_ok(clicked);
            },
            'no handle clicks if disabled'($) {
                let clicked = false;
                const clicker = $mol_button.make({
                    $,
                    click: (event) => { clicked = true; },
                    enabled: () => false,
                });
                const element = clicker.dom_tree();
                const event = $mol_dom_context.document.createEvent('mouseevent');
                event.initEvent('click', true, true);
                element.dispatchEvent(event);
                $mol_assert_not(clicked);
            },
            async 'Store error'($) {
                const clicker = $mol_button.make({
                    $,
                    click: (event) => $.$mol_fail(new Error('Test error')),
                });
                const event = $mol_dom_context.document.createEvent('mouseevent');
                $mol_assert_fail(() => clicker.event_activate(event), 'Test error');
                await Promise.resolve();
                $mol_assert_equal(clicker.status()[0].message, 'Test error');
            },
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));


//# sourceMappingURL=node.test.js.map
